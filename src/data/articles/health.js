// Long-form guides + extra FAQs for Health Care Solutions pages.

export const HEALTH_ARTICLES = {
  /* ------------------------------------------------------------------ */
  smartonco: {
    article: {
      heading: 'Oncology management software: how SmartOnco supports safer cancer care',
      updated: '2026-12',
      takeaways: [
        'Oncology management software records the whole cancer journey — diagnosis, staging, protocols, chemotherapy, radiotherapy, trials and survivorship.',
        'Chemotherapy is high-risk; barcode checks, two-pharmacist sign-off and dose recalculation reduce errors.',
        'SmartOnco follows [HL7 FHIR](https://hl7.org/fhir/), [SNOMED CT](https://www.snomed.org), [DICOM](https://www.dicomstandard.org) and [CDISC](https://www.cdisc.org) standards.',
        'Protocols draw on internationally recognised guidelines such as [NCCN](https://www.nccn.org) and [ESMO](https://www.esmo.org).',
        'A pharmaceutical sales analytics module turns field and SAP data into OLAP reports.',
      ],
      sections: [
        { h: 'What is oncology management software?', p: [
          'Oncology management software is a specialised clinical system for cancer services. Unlike a general EMR, it understands staging, treatment regimens, cycles, cumulative doses, multidisciplinary team (MDT) decisions and clinical trials. It gives oncologists, nurses and pharmacists one structured record for each patient, from first consultation to long-term follow-up.',
          '[SmartOnco](/healthcare/smartonco-oncology-platform-in-saudi-arabia) is Absolute Solutions\' oncology platform. It sits alongside our wider [hospital information system portfolio](/healthcare/hospital-information-systems-in-saudi-arabia) and can exchange data with existing HIS and national cancer registries.',
        ] },
        { h: 'Core modules', list: [
          '**Patient oncology profile:** TNM staging, genomic results, MDT notes and patient-reported outcomes.',
          '**Treatment planning:** NCCN/ESMO protocol library, BSA and creatinine clearance dosing, approval workflow and interaction alerts.',
          '**Chemotherapy administration:** barcode verification, pre-medication orders, CTCAE toxicity grading and dose modification.',
          '**Radiation oncology:** DICOM-RT integration, fraction tracking, cumulative dose and machine scheduling.',
          '**Clinical trials:** eligibility screening, consent tracking, SAE reporting and CDISC ODM export.',
          '**Analytics:** survival curves, outcomes, protocol compliance and tumour board analytics.',
        ] },
        { h: 'How SmartOnco makes chemotherapy safer', p: [
          'Chemotherapy errors can be catastrophic because doses are narrow and cumulative. SmartOnco requires two-pharmacist sign-off, verifies patient identity at five points, recalculates weight-based doses every cycle, tracks lifetime cumulative doses and prints barcoded preparation labels. Barcodes are checked again at the bedside before administration. Each step is recorded, which supports both patient safety and accreditation reviews by bodies such as [JCI](https://www.jointcommissioninternational.org).',
        ] },
        { h: 'Multidisciplinary team (MDT) collaboration', p: [
          'Most cancer decisions are made by teams. SmartOnco registers cases for MDT meetings, builds the agenda, provides structured discussion templates, records the consensus decision and produces outcome letters for referring doctors and patients. Follow-up tasks are tracked so decisions turn into actions. Supporting images and reports can be stored in a [document management system](/business-applications/document-management-system-in-saudi-arabia).',
        ] },
        { h: 'Genomics and precision medicine', p: [
          'Precision oncology depends on molecular data. SmartOnco imports next-generation sequencing (NGS) results, tracks biomarkers, suggests targeted therapies based on mutation profiles and matches patients to genomic trials. Genomic reports are stored with version history, so clinicians always see which result informed a decision. Advanced analytics can be extended by our [AI development team](/business-applications/ai-development-outsourcing).',
        ] },
        { h: 'Clinical trials and research', p: [
          'Trials need strict data. The platform configures inclusion and exclusion criteria, randomises patients for interventional studies, builds case report forms, tracks protocol deviations and exports data in CDISC ODM XML. Structured treatment data also feeds population-level research, including disease registries like our [Medical Registry Application](/healthcare/medical-registry-software-in-saudi-arabia).',
        ] },
        { h: 'Pharmaceutical sales analytics', p: [
          'SmartOnco also includes a pharmaceutical sales intelligence capability, delivered for Novartis. Sales team activity and SAP data are captured, consolidated and analysed into OLAP reports by region, customer and sales representative, giving commercial teams the same structured view that clinicians get from the clinical modules.',
        ] },
        { h: 'Standards and interoperability', p: [
          'SmartOnco offers HL7 FHIR R4 read/write APIs, ICD-10-CM with ICD-O-3 morphology, SNOMED CT terminology, DICOM and DICOM-RT for imaging and radiotherapy, and CDISC ODM for trial data, with privacy controls aligned to HIPAA and PDPA principles. In Saudi Arabia, health data must also follow [Ministry of Health](https://www.moh.gov.sa) requirements and national data protection law.',
        ] },
        { h: 'Implementation steps', list: [
          '**Clinical workshops** with oncologists, nurses and pharmacists to map pathways.',
          '**Protocol set-up** — your regimens loaded and approved by clinical leads.',
          '**Integration** with HIS, pharmacy, laboratory and radiotherapy systems.',
          '**Testing** of dosing and safety rules by our [QA specialists](/business-applications/quality-assurance-testing).',
          '**Training and go-live** with super users on every ward and clinic.',
        ] },
        { h: 'Key terms explained', list: [
          '**TNM staging:** a system describing tumour size, nodes and metastasis.',
          '**BSA:** body surface area, used to calculate many chemotherapy doses.',
          '**CTCAE:** common criteria for grading treatment side effects.',
          '**MDT:** multidisciplinary team meeting that agrees each patient\'s plan.',
        ] },
        {"h": "Benefits for hospitals and cancer centres", "list": ["**Patient safety:** barcode checks, two-pharmacist sign-off and interaction alerts reduce chemotherapy errors.", "**Consistent decisions:** standard protocols and structured MDT records support the same quality of care for every patient.", "**Research ready:** structured data feeds trials, audits and quality improvement without manual abstraction.", "**Accreditation:** complete documentation supports JCI and oncology accreditation reviews."], "p": ["Cancer services that move from paper flowsheets and generic EMR templates to a dedicated oncology system usually see the biggest gains in pharmacy workflow and MDT preparation. Supporting systems such as [inventory management](/business-applications/inventory-management-system-in-saudi-arabia) for drug stock and [procurement automation](/business-applications/procurement-automation-in-saudi-arabia) for oncology supplies complete the operational picture."]},
        {"h": "Next steps", "p": ["Book a clinical demo with your oncology, pharmacy and nursing leads. We will walk through a patient journey on your regimens and propose a phased plan — often starting with chemotherapy safety, then MDT and trials. See also our [time and attendance system](/business-applications/time-attendance-system-in-saudi-arabia) for rostering oncology staff."]},
        {"h": "A closer look at the oncology care pathway", "p": ["Cancer care follows a long and complex pathway: referral and diagnosis, staging, multidisciplinary review, treatment planning, chemotherapy, radiotherapy or surgery, supportive care and long-term follow-up. Each step involves different specialists and departments, and each depends on accurate information from the step before. Oncology management software such as SmartOnco keeps the whole pathway in one patient record, so the oncologist, pharmacist, nurse and radiation team all work from the same diagnosis, stage, protocol and treatment history."]},
        {"h": "Three real-world scenarios", "p": ["**Chemotherapy ordering.** An oncologist selects an approved regimen. Doses are calculated from the patient's weight, height and lab results, checked against limits and sent to pharmacy for verification, removing transcription steps where errors often occur.", "**Tumour board review.** A complex case is listed for the multidisciplinary meeting. Imaging, pathology and history are prepared in advance, the team records its recommendation in the system, and the plan is visible to every clinician involved.", "**Toxicity during treatment.** A patient reports side effects between cycles. Nurses record grades using standard criteria, and the oncologist adjusts the next dose with a clear record of the reason."]},
        {"h": "Paper and generic EMR vs specialised oncology software", "p": ["Many hospitals manage chemotherapy with paper protocols or generic order sets in a general EMR. These approaches struggle with cycle-based treatment, cumulative dose limits, complex dose adjustments and the coordination between oncology, pharmacy and nursing. Specialised oncology software models regimens, cycles and days natively, enforces safety checks at every step and tracks each patient's progress through their plan, which general systems rarely do well."]},
        {"h": "Medication safety in chemotherapy", "p": ["Chemotherapy drugs have narrow safety margins, so errors can cause serious harm. Key safeguards include standard regimen libraries approved by a pharmacy and therapeutics committee, automatic body surface area and renal function calculations, dose banding, cumulative dose tracking, independent double checks and barcode verification at administration. Guidance from organisations such as [ASCO](https://www.asco.org/) and the [Institute for Safe Medication Practices](https://www.ismp.org/) informs how these checks are designed."]},
        {"h": "Staging and clinical data quality", "p": ["Accurate staging drives treatment decisions and outcome reporting. The system supports structured staging using the [AJCC/UICC TNM classification](https://www.uicc.org/resources/tnm), along with histology, biomarkers and performance status. Capturing these as structured fields, not free text, allows reliable reporting to [cancer registries](/healthcare/medical-registry-software-in-saudi-arabia) and supports research and quality improvement."]},
        {"h": "Nursing and day-care workflows", "p": ["Oncology day units run tight schedules. Nurses need to see which patients are due, whether labs are within limits, whether pharmacy has prepared the drugs and what pre-medications are required. Chair scheduling, administration records and toxicity documentation in one place reduce waiting times for patients and stress for staff."]},
        {"h": "Integration with hospital systems", "p": ["Oncology software connects to the [hospital information system](/healthcare/hospital-information-systems-in-saudi-arabia) for patient demographics and admissions, to the laboratory system for results, to pharmacy for dispensing, to PACS for imaging and to billing for charges. Standards such as [HL7 FHIR](https://www.hl7.org/fhir/) make these connections more reliable and easier to maintain."]},
        {"h": "Measuring quality of cancer care", "p": ["Useful measures include time from diagnosis to first treatment, protocol adherence, medication errors and near misses, chemotherapy-related admissions, survival outcomes by stage and patient-reported experience. Structured data in the system makes these measures available without manual chart review, supporting accreditation and quality programmes."]},
        {"h": "Patient engagement and follow-up", "p": ["Cancer survivors need long-term follow-up for recurrence and late effects. The system schedules surveillance visits and tests, records outcomes and flags overdue patients. Patient education materials and contact details for urgent symptoms help patients manage treatment at home with confidence."]},
        {"h": "Frequently overlooked requirements", "p": ["Projects often underestimate regimen library build, Arabic and English documentation, and training. Building and validating protocols takes clinical time; patient materials may need both languages; and staff need hands-on training before go-live. Planning these early protects the go-live date and patient safety."]},
        {"h": "Governance and clinical ownership", "p": ["Oncology software is a clinical tool, so clinicians must own its content. A governance group of oncologists, pharmacists and nurses approves regimens, reviews safety reports and prioritises changes. IT supports the platform, but clinical decisions stay with the people accountable for patient care."]},
        {"h": "Getting started", "p": ["Most implementations begin with chemotherapy ordering and administration in one unit, followed by tumour boards, staging and follow-up. A pilot with close clinical involvement builds confidence before wider rollout. To discuss a demonstration, [contact our team](/contact)."]},
        {"h": "Benefits for patients, clinicians and managers", "p": ["Patients benefit from safer treatment, fewer delays and clearer communication about their plan. Oncologists spend less time on calculations and paperwork and more on clinical decisions. Pharmacists verify orders with full context rather than chasing missing information. Nurses know exactly what to give, when and with which precautions. Managers see activity, capacity and outcomes in real time, which helps them plan staffing, chairs and drug budgets. Together, these benefits make oncology services more reliable as patient numbers grow."]},
        {"h": "Trends in oncology informatics", "p": ["Cancer care is becoming more personalised, with targeted therapies and immunotherapies chosen according to tumour biomarkers. This raises the need for structured genomic and biomarker data in the record, decision support for complex regimens and stronger links to research. Remote symptom monitoring and patient apps are also growing, letting teams catch side effects earlier. Software that captures structured data today is what makes these advances practical."]},
        {"h": "Who benefits most", "p": ["Cancer centres, oncology departments in general hospitals, haematology units and private oncology clinics gain the most, particularly where chemotherapy volumes are rising and paper or generic systems are struggling to keep up safely."]},
        {"h": "Questions to ask before choosing oncology software", "p": ["Ask whether the system models cycles and regimens natively, how dose calculations and limits are configured, how it connects to your HIS, lab and pharmacy systems, whether it supports Arabic patient materials, how regimens are kept current, and what training and go-live support is included."]},
        {"h": "Support after go-live", "p": ["Ongoing support covers regimen updates, user training for new staff, upgrades and quick response to clinical safety issues raised by users."]},
        { h: 'Why Absolute Solutions', p: [
          'We are a Riyadh-based [healthcare and software company](/about) with clinical, pharmaceutical and registry projects in the region. Hospitals can combine SmartOnco with our [healthcare outsourcing services](/business-applications/healthcare-services-outsourcing-in-saudi-arabia) for implementation staff, and protect clinical systems with [Raptor Eye](/enterprise-solutions/raptor-eye-cybersecurity). Request a clinical demo for your oncology team.',
        ] },
      ],
    },
    faqs: [
      { q: 'Can SmartOnco integrate with our existing hospital information system?', a: 'Yes. SmartOnco exchanges data through HL7 FHIR R4 APIs and can connect with HIS, pharmacy, laboratory and radiotherapy systems.' },
      { q: 'Can we load our own chemotherapy regimens?', a: 'Yes. Alongside the NCCN/ESMO-based protocol library, your approved local regimens can be configured with dosing rules and approval workflows.' },
      { q: 'Does SmartOnco support radiotherapy departments?', a: 'Yes. It integrates DICOM-RT data, tracks fractions and cumulative dose and schedules treatment machines.' },
      { q: 'Can SmartOnco support cancer registry reporting?', a: 'Structured staging and treatment data can be shared with national cancer registries and research databases.' },
      { q: 'Is patient data kept private?', a: 'Access is role-based and audited, and privacy controls follow HIPAA and PDPA principles alongside local requirements.' },
      { q: 'Who is the pharmaceutical sales module for?', a: 'It is for pharmaceutical commercial teams who need sales analytics by region, customer and representative from field and SAP data.' },
      { q: 'How long does implementation take?', a: 'It depends on the number of departments, regimens and integrations; we agree a phased plan after clinical workshops.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  'medical-registry': {
    article: {
      heading: 'Disease registry software: building a registry that researchers and patients use',
      updated: '2026-12',
      takeaways: [
        'Disease registry software collects structured data about people with a specific condition, over time.',
        'Registries support research, public health planning and better care — if data is complete and people participate.',
        'Our platform combines a community portal, a mobile survey app, analytics and ongoing support.',
        'It was deployed as a COVID-19 registry and works on web, iOS and Android, including offline.',
        'Coding standards such as [ICD](https://www.who.int/standards/classifications/classification-of-diseases) keep registry data comparable.',
      ],
      sections: [
        { h: 'What is disease registry software?', p: [
          'Disease registry software is a system for collecting, storing and analysing standardised information about people who share a medical condition — for example diabetes, cancer, a rare disease or an infectious disease. Over time, the registry shows how many people are affected, how they are treated and what outcomes they experience.',
          'Our [Medical Care Registries](/healthcare/medical-registry-software-in-saudi-arabia) platform adds something many registries lack: a community portal and mobile app that keep patients and volunteers engaged, so data keeps coming in.',
        ] },
        { h: 'Why registries matter', p: [
          'Registries give health authorities first-hand data to plan services, help researchers recruit participants and study real-world outcomes, and give clinicians evidence about which treatments work best. Health organisations such as the [World Health Organization](https://www.who.int) and national authorities use registry data to track disease trends; in Saudi Arabia, strategic health planning is coordinated by the [Ministry of Health](https://www.moh.gov.sa) and its partners.',
        ] },
        { h: 'Platform components', list: [
          '**Web portal:** awareness content, forums, blogs, wikis, FAQs, social feeds, video and donations.',
          '**Survey and data collection:** survey builder, quick polls, newsletters and contact forms.',
          '**Mobile app:** cloud-based field data collection on iOS and Android, with offline support.',
          '**Analytics:** pivot reports, interactive charts, dashboards and data export.',
          '**Support:** maintenance, monitoring and content updates.',
        ] },
        { h: 'The nine objectives a registry should meet', p: [
          'We design each registry around nine objectives: first-hand information about people with the condition; tracking trends in disease and treatment counts; community engagement in research; visibility into patients, medications and community data; statistical analysis of behaviours and patterns; decision support for clinicians, researchers and administrators; more efficient clinical research; cost-effective registry management; and maximising the value of collected data.',
        ] },
        { h: 'From awareness to decision support', list: [
          '**Community awareness** — content that explains the condition and invites participation.',
          '**Patient registration** — people with the condition join the registry.',
          '**Survey and data capture** — online or offline, on web or mobile.',
          '**Analytics and trends** — pivot reports and dashboards for researchers.',
          '**Decision support** — insight for clinicians and administrators.',
        ] },
        { h: 'Data quality and privacy', p: [
          'A registry is only useful if data is accurate and trusted. We use structured forms, validation rules and standard code sets, and design consent, access control and retention around Saudi data protection law administered by [SDAIA](https://sdaia.gov.sa). Platforms can be hosted in-Kingdom on our [enterprise servers](/infrastructure/enterprise-servers-in-saudi-arabia) with secure [storage](/infrastructure/enterprise-storage-in-saudi-arabia), monitored by [Raptor Eye](/enterprise-solutions/raptor-eye-cybersecurity) and tested by our [QA team](/business-applications/quality-assurance-testing).',
        ] },
        { h: 'Connecting registries with clinical systems', p: [
          'Registries become richer when they receive data from clinical systems. Oncology data can flow from [SmartOnco](/healthcare/smartonco-oncology-platform-in-saudi-arabia); encounter and laboratory data from a [hospital information system](/healthcare/hospital-information-systems-in-saudi-arabia); and analysts can apply machine learning with our [AI development services](/business-applications/ai-development-outsourcing). Staff for data management can be provided by our [healthcare outsourcing](/business-applications/healthcare-services-outsourcing-in-saudi-arabia) team.',
        ] },
        { h: 'Implementation steps', list: [
          'Define the condition, objectives and minimum dataset with clinical and research leads.',
          'Design surveys, consent and data flows; configure the portal and app.',
          'Produce launch content — video, graphics and blogs — to raise awareness.',
          'Pilot with a small group, refine forms, then launch publicly.',
          'Review analytics monthly and update content and questions as the registry grows.',
        ] },
        { h: 'Key terms explained', list: [
          '**Registry:** an organised system that collects uniform data on a defined population.',
          '**Minimum dataset:** the essential fields every record must contain.',
          '**Pivot report:** an interactive table for slicing data by any field.',
          '**Offline capture:** data recorded without a connection and synced later.',
        ] },
        {"h": "Benefits of a modern registry platform", "list": ["**Research enablement:** structured disease data supports clinical research and outcomes analysis.", "**Decision support:** dashboards give administrators timely insight into trends and resources.", "**Community engagement:** the portal and app keep patients, families and volunteers involved.", "**Cost effectiveness:** cloud delivery removes the cost of building registry infrastructure."], "p": ["Registries also benefit from good operational tools around them: case follow-up through [case management software](/enterprise-solutions/case-management-system-in-saudi-arabia), document storage in a [DMS](/business-applications/document-management-system-in-saudi-arabia) and secure connectivity from our [network team](/infrastructure/network-infrastructure-in-saudi-arabia)."]},
        {"h": "Next steps", "p": ["Tell us the condition, the population and the questions you want the registry to answer. We will propose a minimum dataset, a launch plan for awareness content and a hosting model, and show the portal and mobile app working with sample data."]},
        {"h": "Who uses registries", "p": ["Our registry platform serves healthcare organisations, public health authorities, research institutions and patient associations. Clinicians and researchers use the analytics; administrators use dashboards to plan services; and patients and volunteers use the portal and app to contribute their data and stay informed."]},
        {"h": "A closer look at registry design", "p": ["A disease registry is a structured collection of data about patients with a particular condition, gathered over time to understand incidence, treatment and outcomes. Good registry design starts with clear objectives: public health surveillance, quality improvement, research or all three. Those objectives define the data elements, case definitions, sources and follow-up rules. Registry software then turns the design into forms, validation rules, workflows and reports that data managers and clinicians can use every day."]},
        {"h": "Three real-world scenarios", "p": ["**National cancer registry.** Cases arrive from hospitals, pathology labs and death records. The system matches reports for the same patient, applies coding standards and produces incidence statistics for health authorities.", "**Rare disease registry.** A specialist centre tracks a small number of patients across years. Longitudinal follow-up forms and patient-reported outcomes support research into treatment response.", "**Quality registry.** A hospital group monitors outcomes after cardiac surgery. Standard measures are compared across sites to identify best practice and areas for improvement."]},
        {"h": "Spreadsheets vs registry software", "p": ["Many registries start in spreadsheets, which quickly become hard to manage. Duplicates creep in, validation is weak, access control is limited and longitudinal follow-up is difficult. Registry software enforces data standards, prevents duplicates, controls who can see identifiable data and keeps a full audit trail. As the registry grows, these features protect both data quality and patient privacy."]},
        {"h": "Data standards and coding", "p": ["Consistent coding makes registry data comparable over time and across sites. Cancer registries use [ICD-O-3](https://www.who.int/standards/classifications/other-classifications/international-classification-of-diseases-for-oncology) for topography and morphology, while other registries use ICD-10, SNOMED CT or condition-specific classifications. Built-in code lists, validation rules and edit checks catch errors at entry, and international guidance from bodies such as the [IARC](https://www.iarc.who.int/) supports quality standards."]},
        {"h": "Record linkage and deduplication", "p": ["Patients appear in many sources, often with slight differences in names, dates or identifiers. Linkage rules compare multiple fields to identify likely matches, and data managers review uncertain cases. Correct linkage avoids counting the same patient twice and makes follow-up and outcome tracking possible."]},
        {"h": "Privacy and ethics", "p": ["Registries hold sensitive health information, so strong safeguards are needed. Role-based access, pseudonymisation for research extracts, secure hosting, audit logs and data sharing agreements protect patients. Research use often requires ethics approval and follows principles such as the [WHO guidance on health data](https://www.who.int/). In Saudi Arabia, the Personal Data Protection Law also applies."]},
        {"h": "Data collection from hospitals", "p": ["Reporting burden is a common reason registries miss cases. Integration with [hospital information systems](/healthcare/hospital-information-systems-in-saudi-arabia), laboratory systems and [oncology software such as SmartOnco](/healthcare/smartonco-oncology-platform-in-saudi-arabia) allows cases to be identified and pre-filled automatically, leaving abstractors to confirm and complete details rather than re-type them."]},
        {"h": "Reporting and analytics", "p": ["Registries deliver value through their outputs: incidence and survival statistics, quality indicators, maps and trend charts, research datasets and annual reports. Configurable reports and secure research extracts let different audiences get what they need without exposing identifiable data unnecessarily."]},
        {"h": "Measuring registry quality", "p": ["Standard quality measures include completeness of case ascertainment, timeliness of reporting, validity of coded data and the proportion of cases confirmed microscopically or by other reliable methods. Tracking these indicators helps registries earn trust and meet international standards."]},
        {"h": "Frequently overlooked requirements", "p": ["Teams often underestimate abstractor training, change management for data definitions and long-term funding for follow-up. Registries run for decades, so the software must support changes in classifications and definitions without breaking historical comparisons."]},
        {"h": "Governance", "p": ["A steering committee with clinicians, epidemiologists and data managers should own the data dictionary, approve research requests and review quality reports. Clear governance makes the registry a trusted, shared resource rather than a single department's database."]},
        {"h": "Getting started", "p": ["Begin by agreeing objectives and a minimum dataset, then configure forms and rules, migrate existing data and pilot with a small number of reporting sites. Expand reporting sources once processes are stable. To discuss your registry, [contact our team](/contact)."]},
        {"h": "Benefits for health systems and research", "p": ["A well-run registry tells health leaders how many people develop a disease, who they are, how they are treated and how they fare. That evidence guides screening programmes, service planning and resource allocation. Clinicians use registry outputs to compare their results with peers and improve care. Researchers gain reliable, long-term data for studies that would otherwise take years to collect. Patients benefit indirectly, through better services and treatments shaped by real-world evidence."]},
        {"h": "Patient-reported outcomes", "p": ["Clinical data tells only part of the story. Patient-reported outcome measures capture symptoms, function and quality of life in the patient's own words. Registry software can send secure questionnaires by SMS or email, link responses to clinical records and track changes over time. These insights help clinicians and researchers understand what matters most to patients living with the condition."]},
        {"h": "Trends in registry science", "p": ["Registries are moving toward automated case capture from electronic records, real-time dashboards, linkage with other national datasets and use as platforms for pragmatic clinical trials. International collaboration through common data models also lets registries compare results across countries, strengthening research power for rare conditions."]},
        {"h": "Who benefits most", "p": ["Ministries and public health authorities, university hospitals, specialist centres, professional societies and research groups gain the most, especially where reliable long-term data on a disease is currently missing or scattered."]},
        {"h": "Questions to ask before choosing registry software", "p": ["Ask whether the system supports your coding standards, how it handles record linkage and duplicates, how forms and rules are changed without programming, what privacy controls protect identifiable data, how research extracts are produced, and whether it can receive data automatically from hospital systems. Ask how the vendor supports long-term changes in classifications and definitions."]},
        {"h": "Cost and sustainability", "p": ["Registries need stable, long-term funding for staff, software and follow-up. Automated data capture and good tools reduce the cost per case and make the registry easier to sustain over many years."]},
        {"h": "Support after go-live", "p": ["Ongoing support covers new data elements, updated code lists, abstractor training, upgrades and help with annual reporting. A responsive partner keeps the registry current as clinical knowledge and reporting needs evolve."]},
        { h: 'Why Absolute Solutions', p: [
          'We are a Riyadh [software company](/about) with healthcare products and a registry already proven in a COVID-19 deployment. We build the platform, produce the content and keep it running, so your team can focus on research and care. See all our [healthcare solutions](/saudi-arabia).',
        ] },
      ],
    },
    faqs: [
      { q: 'What conditions can the registry platform support?', a: 'Any condition with a defined population and dataset — chronic diseases, cancers, rare diseases or infectious diseases — because forms and reports are configurable.' },
      { q: 'Can patients register themselves?', a: 'Yes. The portal and mobile app support self-registration and surveys, with consent captured as part of the process.' },
      { q: 'How is data quality maintained?', a: 'Structured forms, validation rules, standard coding and regular review of analytics keep registry data consistent.' },
      { q: 'Can the registry be hosted inside Saudi Arabia?', a: 'Yes. It can be hosted on in-Kingdom servers to meet data residency expectations.' },
      { q: 'Can we raise funds for research through the portal?', a: 'Yes. The portal includes quick donation functionality to support research funding.' },
      { q: 'Do you provide training for registry staff?', a: 'Yes. We train administrators and data managers and provide ongoing support and maintenance.' },
      { q: 'Can registry data be shared with researchers?', a: 'Authorised users can export data for external research according to your governance and consent rules.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  'medical-healthcare-industries-solutions': {
    article: {
      heading: 'Hospital information system in Saudi Arabia: choosing HIS, EMR, LIS and PACS',
      updated: '2026-12',
      takeaways: [
        'A hospital information system (HIS) runs registration, scheduling, beds, orders and billing; the EMR holds clinical records.',
        'Laboratory (LIS) and radiology (RIS/PACS) systems complete the picture — and must exchange data via [HL7 FHIR](https://hl7.org/fhir/) and [DICOM](https://www.dicomstandard.org).',
        'Saudi providers also need insurance workflows overseen by the [Council of Health Insurance](https://www.chi.gov.sa).',
        'Our portfolio covers HIS, EMR, LIS, RIS/PACS, insurance and TPA, and analytics.',
        'Healthcare work includes HCM at Riyad Bank (6,000+ users) and SmartOnco at Novartis.',
      ],
      sections: [
        { h: 'What is a hospital information system?', p: [
          'A hospital information system is the operational backbone of a hospital: it manages patient registration, appointments, admissions, transfers and discharges, beds, orders, pharmacy, billing and the reports managers rely on. Around it sit specialised systems — the electronic medical record (EMR) for clinical documentation, the laboratory information system (LIS), the radiology information system with PACS for images, and insurance platforms for claims.',
          'Our [healthcare industries portfolio](/healthcare/hospital-information-systems-in-saudi-arabia) provides each of these modules on one interoperable, standards-based architecture.',
        ] },
        { h: 'The modules a modern hospital needs', list: [
          '**HIS:** OPD, IPD and ED scheduling, ADT and bed management, clinical pathways, support services and revenue cycle.',
          '**EMR:** structured notes with ICD and SNOMED coding, CPOE, SOAP notes, decision support and medication reconciliation.',
          '**LIS:** analyser interfacing via HL7 LIS2-A2, specimen tracking, auto-verification, panic values and QC.',
          '**RIS/PACS:** scheduling, reporting, DICOM image storage, teleradiology and AI image analysis.',
          '**Insurance and TPA:** eligibility, pre-authorisation, claims adjudication, fraud detection and member portal.',
          '**Analytics and BI:** clinical KPIs, operational dashboards, predictive readmission and quality indicators.',
        ] },
        { h: 'Interoperability: why standards decide success', p: [
          'Most hospitals run systems from several vendors. Without standards, data is re-typed, results arrive late and errors creep in. Our modules exchange patient, clinical and administrative data through HL7 FHIR R4, interface analysers with HL7 LIS2-A2, store and display images with DICOM 3.0, and code diagnoses and procedures with ICD-10-CM/PCS and [SNOMED CT](https://www.snomed.org). Integration between systems can be built and supported by our [IBM integration specialists](/business-applications/ibm-websphere-message-broker).',
        ] },
        { h: 'Patient safety and clinical quality', p: [
          'Computerised order entry and decision support reduce medication errors and adverse events. Barcode verification on the medication administration record confirms the right drug for the right patient, and medication reconciliation at admission, transfer and discharge prevents omissions. Oncology services can add [SmartOnco](/healthcare/smartonco-oncology-platform-in-saudi-arabia) for chemotherapy safety, and governance documentation supports [JCI accreditation](https://www.jointcommissioninternational.org).',
        ] },
        { h: 'Revenue cycle and insurance', p: [
          'Healthcare revenue depends on accurate registration, coding and claims. The platform verifies eligibility in real time, generates pre-authorisation requests and tracks follow-up, submits claims in XML/EDI formats, and manages denials through identification, appeal and resubmission. Dashboards show net collection rate, days in accounts receivable and denial rate. Coding and billing staff can be provided by our [healthcare outsourcing services](/business-applications/healthcare-services-outsourcing-in-saudi-arabia), and invoices aligned with [ZATCA e-invoicing](/banking-finance/billing-tax-automation-in-saudi-arabia).',
        ] },
        { h: 'Infrastructure and security', p: [
          'Clinical systems must be available around the clock. We size and supply [enterprise servers](/infrastructure/enterprise-servers-in-saudi-arabia) and [storage](/infrastructure/enterprise-storage-in-saudi-arabia) for HIS and PACS archives, design resilient [networks](/infrastructure/network-infrastructure-in-saudi-arabia) and protect the environment with the [Raptor Eye cybersecurity platform](/enterprise-solutions/raptor-eye-cybersecurity), which supports frameworks including NCA ECC and HIPAA. Releases are tested by our [QA team](/business-applications/quality-assurance-testing) before they reach wards.',
        ] },
        { h: 'How to choose a hospital information system', list: [
          'Check interoperability first: FHIR APIs, HL7 interfaces and DICOM support.',
          'Ask how Arabic, Hijri dates and Saudi insurance workflows are handled.',
          'Review safety features: CPOE, barcode MAR, decision support and audit trails.',
          'Plan data migration and training as carefully as the software itself.',
          'Choose a partner who can also support infrastructure and security locally.',
        ] },
        { h: 'Implementation approach', p: [
          'We start with clinical and operational workshops, configure pathways, order sets and charge masters, migrate data from legacy systems, integrate devices and external partners, and go live in phases with super users and a command centre. Health authorities and research teams can add our [Medical Registry Application](/healthcare/medical-registry-software-in-saudi-arabia) on top of the same data.',
        ] },
        { h: 'Key terms explained', list: [
          '**ADT:** admission, discharge and transfer — the core patient-movement workflow.',
          '**CPOE:** computerised provider order entry for medications and tests.',
          '**MAR:** medication administration record.',
          '**PACS:** picture archiving and communication system for medical images.',
        ] },
        {"h": "Benefits you can expect", "list": ["**Safer care:** decision support and CPOE reduce medication errors and adverse events.", "**Efficiency:** integrated workflows remove paper and duplication and speed up patient flow.", "**Revenue:** accurate billing and claims management reduce leakage and improve collections.", "**Better decisions:** real-time dashboards for every level of management."], "p": ["Hospitals also run supporting operations on the same foundation — staff attendance through our [time and attendance system](/business-applications/time-attendance-system-in-saudi-arabia), medical supplies through [inventory management](/business-applications/inventory-management-system-in-saudi-arabia) and purchasing through [procurement automation](/business-applications/procurement-automation-in-saudi-arabia)."]},
        {"h": "Next steps", "p": ["Share your current systems, bed count, departments and integration partners. We will propose a modular roadmap — for example starting with LIS or RIS/PACS — and a realistic plan for data migration, training and go-live."]},
        {"h": "A closer look at the hospital systems landscape", "p": ["A modern hospital runs several core systems. The hospital information system (HIS) handles registration, scheduling, admissions and billing. The electronic medical record (EMR) holds clinical notes, orders and results. The laboratory information system (LIS) manages samples and results; the radiology information system and PACS manage imaging; and pharmacy systems manage medication. Choosing whether these come from one vendor or several, and how they connect, is one of the most important decisions a healthcare provider makes."]},
        {"h": "Three real-world scenarios", "p": ["**New private hospital.** A provider opening a new facility chooses an integrated HIS and EMR to go live quickly with consistent workflows, adding specialist modules such as [oncology](/healthcare/smartonco-oncology-platform-in-saudi-arabia) later.", "**Clinic group expansion.** A growing group needs shared patient records across sites. A central system with standard templates lets patients visit any clinic while doctors see a complete history.", "**Insurance claims pressure.** A hospital faces rising rejections. Linking clinical documentation, coding and billing, and connecting to [NPHIES](https://nphies.sa/), improves claim accuracy and speeds payment."]},
        {"h": "Single suite vs best-of-breed", "p": ["A single integrated suite offers one database, consistent screens and simpler support, but may be weaker in specialist areas. Best-of-breed combines specialist systems for each department, offering deeper features but requiring more integration work and governance. Many providers choose a core suite for HIS and EMR and add specialist systems where clinical needs justify them, connected through standard interfaces."]},
        {"h": "Interoperability standards", "p": ["Systems must exchange information reliably. HL7 v2 messages remain common for admissions, orders and results; [HL7 FHIR](https://www.hl7.org/fhir/) is increasingly used for modern APIs; and DICOM is the standard for imaging. Saudi national platforms such as NPHIES and health information exchange initiatives use these standards, so choosing systems with strong standards support reduces integration risk."]},
        {"h": "Clinical safety and decision support", "p": ["Electronic systems improve safety when designed well: allergy and interaction checks, dose limits, critical result alerts, barcode medication administration and standard order sets. Too many alerts, however, cause alert fatigue. Clinical governance should tune decision support so warnings are meaningful and acted upon."]},
        {"h": "Accreditation and regulation", "p": ["Healthcare providers in Saudi Arabia work toward accreditation from [CBAHI](https://portal.cbahi.gov.sa/english/home) and sometimes JCI, and follow Ministry of Health and [Council of Health Insurance](https://chi.gov.sa/en) requirements. Systems that capture structured data, support standard processes and produce quality reports make accreditation preparation far easier."]},
        {"h": "Data protection and cybersecurity", "p": ["Hospitals are frequent targets for cyber attacks. Strong security includes access control by role, audit logs, encryption, network segmentation, backups and regular testing. Infrastructure such as resilient [servers](/infrastructure/enterprise-servers-in-saudi-arabia), protected [storage](/infrastructure/enterprise-storage-in-saudi-arabia) and a monitored [network](/infrastructure/network-infrastructure-in-saudi-arabia) underpins these controls, alongside policies aligned with NCA guidance."]},
        {"h": "How a hospital system rollout works", "p": ["Successful implementations depend on clinical leadership, process design and training as much as on software. A typical plan includes current state review, future workflow design, configuration, data migration, integration testing, end-user training, dress rehearsals and go-live support. Phasing by department or site reduces risk."]},
        {"h": "Measuring success", "p": ["Useful measures include patient waiting times, documentation completeness, medication errors, claim rejection rates, days in accounts receivable, system availability and user satisfaction. Comparing these before and after go-live shows whether the investment is delivering value."]},
        {"h": "Frequently overlooked requirements", "p": ["Providers often overlook Arabic and English support, downtime procedures, data migration from legacy systems and reporting needs. Planning for these early prevents frustration and workarounds after go-live."]},
        {"h": "Total cost of ownership", "p": ["Licence fees are only part of the cost. Infrastructure, integration, training, support, upgrades and internal staff time all add up over the life of the system. Comparing options on a five- to ten-year total cost basis gives a truer picture than comparing purchase prices alone."]},
        {"h": "Getting started", "p": ["Start with a needs assessment that captures clinical, administrative and regulatory requirements, then shortlist vendors and run scripted demonstrations using your own scenarios. Reference visits to similar hospitals add valuable insight. To begin, [contact our team](/contact)."]},
        {"h": "Benefits across the organisation", "p": ["An integrated hospital system gives clinicians a complete, legible record at the bedside, reducing duplicate tests and errors. Patients enjoy faster registration, shorter waits and accurate bills. Finance teams capture charges reliably and submit cleaner claims. Managers gain real-time views of bed occupancy, clinic activity and revenue. Quality teams pull accreditation evidence from structured data instead of manual audits. Over time, the data also supports planning and population health programmes."]},
        {"h": "Patient portals and digital front doors", "p": ["Patients now expect to book appointments, view results, pay bills and message their care team online. Patient portals and mobile apps connected to the HIS reduce call volumes and no-shows while improving satisfaction. Integration with national services such as Sehhaty can further simplify the patient journey across providers."]},
        {"h": "Trends in hospital technology", "p": ["Cloud hosting, AI-assisted documentation, remote patient monitoring and virtual care are changing hospital IT. Saudi health transformation programmes are expanding insurance coverage and digital health services, increasing the need for systems that share data securely. Choosing platforms with open standards and a clear product roadmap helps providers adopt these advances without replacing core systems again."]},
        {"h": "Who benefits most", "p": ["New hospitals, growing clinic groups, specialist centres and providers replacing ageing systems gain the most, because they have the chance to set up integrated workflows and clean data from the start."]},
        {"h": "Questions to ask vendors", "p": ["Ask which hospitals in the region use the system, how it supports NPHIES and national platforms, what HL7 and FHIR interfaces are available, how Arabic is handled in screens and documents, what downtime procedures exist, how upgrades are delivered and what local support is available. Scripted demonstrations using your own patient journeys reveal far more than standard sales presentations."]},
        {"h": "Change management", "p": ["New systems change how clinicians work. Early involvement of doctors and nurses, super-users in each department and visible leadership support help staff adopt new workflows rather than resist them."]},
        {"h": "Support after go-live", "p": ["The weeks after go-live decide whether a new system succeeds. On-site support teams, daily issue reviews, quick fixes to configuration and refresher training help staff settle into new workflows. Longer term, a support agreement should cover upgrades, regulatory changes, new interfaces and performance monitoring, with clear service levels for critical clinical issues."]},
        { h: 'Why Absolute Solutions', p: [
          'We are a Riyadh [software company](/about) whose healthcare work includes HCM at Riyad Bank with 6,000+ users, SmartOnco at Novartis, and solutions for MENGHA, NGHA, AstraZeneca, Jazeera Pharma and the King Salman Center. Explore our [healthcare solutions](/saudi-arabia) or request a consultation.',
        ] },
      ],
    },
    faqs: [
      { q: 'What is the difference between HIS and EMR?', a: 'The HIS manages hospital operations such as registration, beds, orders and billing; the EMR holds the clinical record — notes, orders, results and medications. Our portfolio provides both, integrated.' },
      { q: 'Can we replace only one module, such as the LIS?', a: 'Yes. Modules can be deployed individually and integrated with your existing systems through HL7 and FHIR interfaces.' },
      { q: 'Does the system support Saudi insurance workflows?', a: 'Yes. It covers eligibility, pre-authorisation, claims in XML/EDI formats and denial management for public and private insurers.' },
      { q: 'Is the platform available in Arabic?', a: 'Our healthcare solutions are designed for Saudi providers, including Arabic-language support and Hijri dates where needed.' },
      { q: 'Can PACS images be viewed remotely?', a: 'Yes. RIS/PACS supports teleradiology so radiologists can report remotely.' },
      { q: 'How is data migrated from our old system?', a: 'We extract, cleanse, map and load legacy data, reconcile it with your team and validate it before go-live.' },
      { q: 'Do you provide training and go-live support?', a: 'Yes. We train super users and staff and run a command centre during go-live and hypercare.' },
    ],
  },
};
