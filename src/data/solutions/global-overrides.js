// Neutral international positioning for the 6 Phase 1 Global Niche pages (x-default).
// Written strictly for global enterprise buyers (US, AU, UK, EU, Middle East) without KSA-only bias,
// targeting high-intent niche keywords where AbSol holds deep specialist delivery experience.

export const GLOBAL_NICHE_OVERRIDES = {
  'maximo-outsourcing': {
    metaTitle: 'IBM Maximo Managed Services & MAS Migration | AbSol',
    metaDescription:
      'Specialist IBM Maximo managed services, MAS 8/9 migration on OpenShift, 24/7 AMS support, SAP/Oracle integration and training for global enterprises.',
    eyebrow: 'Global IBM Maximo practice',
    title: 'IBM Maximo Managed Services & MAS Migration',
    highlight: 'IBM Maximo',
    intro:
      'Certified IBM Maximo consultants delivering implementation, Maximo Application Suite (MAS 8/9) upgrades on Red Hat OpenShift, 24/7 application managed services and ERP integration for asset-intensive enterprises worldwide.',
    localUseCase: {
      heading: 'Zero-downtime Maximo 7.6 to MAS migration for multi-site utilities',
      scenario:
        'An international energy and utilities operator running legacy Maximo 7.6 across 14 plants needed to migrate to IBM Maximo Application Suite (MAS) on OpenShift without halting daily preventive maintenance work orders.',
      outcome:
        'Our dedicated Maximo architects executed phased data cleansing, BIRT report refactoring, SAP PM/MM integration testing and weekend cutover — achieving zero unplanned downtime and 1-hour P1 SLA coverage.',
    },
    localIntegrations: ['IBM Maximo Application Suite (MAS 8/9)', 'Red Hat OpenShift', 'SAP ERP & S/4HANA', 'Oracle E-Business Suite', 'Esri ArcGIS', 'IoT / SCADA sensors'],
    engagementModel: {
      heading: 'Flexible global delivery & SLA coverage',
      delivery: 'Dedicated Maximo functional & technical consultants with US, UK/EU and APAC overlapping hours.',
      supportHours: '24/7 L2/L3 AMS support with 1-hour P1 response SLA and named delivery lead.',
      pricingModel: 'Monthly managed services retainer, fixed-scope MAS upgrade, or individual consultant augmentation.',
    },
    complianceNote:
      'ISO/IEC 27001:2022 & ISO 9001:2015 certified delivery — designed to help asset-intensive organisations maintain auditable maintenance and safety records.',
    localFaqs: [
      {
        q: 'How long does an IBM Maximo 7.6 to MAS 8/9 upgrade typically take?',
        a: 'A standard single-instance upgrade with existing customisations typically takes 12 to 20 weeks, including OpenShift readiness, data cleansing, MBO/automation script migration, integration testing and user training.',
      },
      {
        q: 'Can you provide 24/7 Maximo AMS coverage across US and Australian time zones?',
        a: 'Yes. Our delivery centres run follow-the-sun L2 and L3 Maximo support with defined P1/P2 SLAs and overlapping working hours for North America, Europe, Middle East and APAC teams.',
      },
      {
        q: 'Do you handle SAP and Oracle ERP integrations with IBM Maximo?',
        a: 'Yes. We maintain and build Maximo Integration Framework (MIF), REST/OSLC APIs and middleware connectors for SAP, Oracle, Workday and financial systems.',
      },
      {
        q: 'Can we hire a single senior Maximo specialist instead of a full managed team?',
        a: 'Yes. You can engage a single Maximo architect, BIRT/automation script developer or MAS administrator on a monthly basis with no long-term lock-in.',
      },
    ],
  },

  'ibm-websphere-message-broker': {
    metaTitle: 'IBM MQ, WebSphere & ACE Migration Consultants | AbSol',
    metaDescription:
      'Specialist IBM MQ, WebSphere Message Broker and App Connect Enterprise (ACE) migration, E-SQL development and 24/7 production middleware support.',
    eyebrow: 'Global IBM middleware experts',
    title: 'IBM MQ, WebSphere & ACE Integration Specialists',
    highlight: 'IBM MQ',
    intro:
      'Dedicated IBM Integration Bus (IIB), WebSphere Message Broker, IBM App Connect Enterprise (ACE) and IBM MQ specialists supporting mission-critical payment, banking and enterprise messaging backbones worldwide.',
    localUseCase: {
      heading: 'Legacy IIB / WebSphere Message Broker upgrade to IBM ACE 12',
      scenario:
        'A multi-country financial enterprise running 140+ E-SQL message flows on aging WebSphere Message Broker infrastructure faced end-of-support risk and needed zero-loss migration to IBM App Connect Enterprise (ACE).',
      outcome:
        'Our middleware specialists audited every message set, refactored deprecated E-SQL nodes, built automated regression harnesses and cut over in waves with zero dropped IBM MQ transactions.',
    },
    localIntegrations: ['IBM App Connect Enterprise (ACE 12)', 'IBM MQ & MQ Appliance', 'WebSphere / IIB', 'ISO 20022 / SWIFT / FIX', 'Apache Kafka', 'REST / SOAP / XML & COBOL copybooks'],
    engagementModel: {
      heading: 'On-demand senior middleware expertise',
      delivery: 'Pre-vetted E-SQL, ACE and IBM MQ engineers embedded directly into your integration team.',
      supportHours: '24/7 on-call production incident response with overlapping business-hour collaboration.',
      pricingModel: 'Monthly specialist retainer, fixed-scope ACE migration, or 24/7 middleware AMS.',
    },
    complianceNote:
      'ISO/IEC 27001:2022 & ISO 9001:2015 certified processes — supporting audited, guaranteed-delivery messaging for regulated financial and telecom environments.',
    localFaqs: [
      {
        q: 'Do you migrate legacy WebSphere Message Broker and IIB flows to IBM App Connect Enterprise (ACE)?',
        a: 'Yes. We assess existing BAR files, E-SQL code, DFDL/MRM message sets and MQ topologies, then execute phased zero-downtime migrations to IBM ACE on VMs or OpenShift containers.',
      },
      {
        q: 'Can your engineers integrate IBM MQ with modern platforms like Apache Kafka and cloud APIs?',
        a: 'Yes. We frequently build hybrid integration layers bridging IBM MQ and ACE with Kafka event streams, AWS/Azure services and RESTful microservices.',
      },
      {
        q: 'How quickly can an IBM MQ / E-SQL developer join our team?',
        a: 'Senior specialists typically onboard within 1 to 2 weeks after scope confirmation and NDA sign-off.',
      },
      {
        q: 'Do you provide documentation and knowledge transfer for our internal staff?',
        a: 'Every engagement includes updated flow architecture documentation, runbooks and hands-on mentoring so your internal team retains full ownership.',
      },
    ],
  },

  'quality-assurance-testing': {
    metaTitle: 'Offshore QA & Test Automation Services | AbSol',
    metaDescription:
      'Dedicated offshore QA engineers, Playwright/Cypress/Selenium test automation, performance load testing and security QA aligned to your release sprints.',
    eyebrow: 'Global QA & test automation',
    title: 'QA & Automated Software Testing Services',
    highlight: 'Testing',
    intro:
      'Embed dedicated QA engineers and test automation specialists directly into your agile sprints — covering Playwright, Cypress, Selenium, API, performance load testing and WCAG accessibility without slowing releases.',
    localUseCase: {
      heading: 'Cutting regression test cycles from 5 days to 35 minutes for a SaaS platform',
      scenario:
        'A fast-growing B2B SaaS engineering team in North America was delaying bi-weekly releases because manual regression across web, mobile and APIs consumed an entire sprint.',
      outcome:
        'Our dedicated QA automation pod built a CI-integrated Playwright + API regression suite covering 420 critical user journeys — cutting regression time by 90% and reducing production escape defects by 72%.',
    },
    localIntegrations: ['Playwright & Cypress', 'Selenium & Appium', 'JMeter & k6 Load Testing', 'GitHub Actions / GitLab CI / Azure DevOps', 'Jira & TestRail', 'Postman / REST & GraphQL'],
    engagementModel: {
      heading: 'Sprint-aligned QA teams with overlapping hours',
      delivery: 'Dedicated QA leads and SDETs participating in your daily standups, sprint planning and release sign-offs.',
      supportHours: 'Daily overlapping hours for US (EST/CST), UK/EU (GMT/CET) and Australia (AEST).',
      pricingModel: 'Dedicated monthly QA engineers, fixed-scope automation build, or pre-release audit engagement.',
    },
    complianceNote:
      'ISO/IEC 27001:2022 & ISO 9001:2015 certified delivery — structured test evidence, traceability matrices and WCAG 2.1 AA accessibility checks.',
    localFaqs: [
      {
        q: 'How do your offshore QA engineers align with US, UK or Australian sprint schedules?',
        a: 'We assign QA engineers with 4+ hours of daily live overlap with your engineering team so they join standups, verify pull requests in real time and clear blockers before release windows.',
      },
      {
        q: 'Do you write maintainable test automation code inside our own Git repositories?',
        a: 'Yes. All Playwright, Cypress, Appium and k6 scripts live directly in your repository under your IP ownership, running automatically inside your CI/CD pipelines.',
      },
      {
        q: 'Can you test both web/mobile apps and enterprise ERP or banking APIs?',
        a: 'Yes. Our QA specialists cover web UI, iOS/Android mobile apps, REST/GraphQL/ISO 20022 APIs, database integrity and high-concurrency load testing.',
      },
      {
        q: 'How do we start without a long-term commitment?',
        a: 'Most clients begin with a 2-week QA audit and automation pilot on one core module, reviewing real test coverage and velocity before scaling.',
      },
    ],
  },

  'ai-development-outsourcing': {
    metaTitle: 'Dedicated AI Development & LLM Engineering Teams | AbSol',
    metaDescription:
      'Dedicated AI engineers, LLM & RAG specialists, computer vision and MLOps teams deployed in 2 weeks — AI PoCs in 4–6 weeks with full IP ownership.',
    eyebrow: 'Global AI engineering',
    title: 'AI Development & Dedicated LLM Engineering',
    highlight: 'AI Development',
    intro:
      'Deploy pre-vetted machine learning engineers, LLM/RAG architects, computer vision specialists and MLOps engineers within two weeks — turning AI pilots into secure, measurable production systems with full IP ownership.',
    localUseCase: {
      heading: 'Production RAG & document-intelligence agent for enterprise operations',
      scenario:
        'An international logistics and finance group wanted an internal AI assistant that could query 50,000+ technical SOPs, contracts and SQL warehouse tables without hallucinating or leaking private records.',
      outcome:
        'Our AI pod shipped a permission-aware RAG and tool-calling agent in 6 weeks with automated evaluation benchmarks, cutting analyst lookup time by 68% under strict private-cloud hosting.',
    },
    localIntegrations: ['OpenAI / Anthropic / Azure OpenAI', 'AWS Bedrock & Vertex AI', 'LangGraph & custom agent frameworks', 'PostgreSQL pgvector & Qdrant', 'Snowflake / BigQuery / SQL Server', 'MLflow & Kubernetes MLOps'],
    engagementModel: {
      heading: 'Transparent 4-phase AI delivery with full IP ownership',
      delivery: 'Dedicated AI engineers or cross-functional AI pods (ML engineer + full-stack + MLOps) working inside your cloud VPC.',
      supportHours: 'Overlapping engineering windows for US, UK/EU, Middle East and APAC teams.',
      pricingModel: '4–6 week fixed-scope AI Proof-of-Concept or monthly dedicated AI engineering squad.',
    },
    complianceNote:
      'ISO/IEC 27001:2022 & ISO 9001:2015 certified engineering — private VPC deployment, zero third-party model training on your data, and full NDA/IP assignment.',
    localFaqs: [
      {
        q: 'Who owns the code, fine-tuned models and intellectual property?',
        a: 'You retain 100% ownership of all source code, prompts, pipelines, fine-tuned weights and documentation under strict NDA and IP assignment agreements.',
      },
      {
        q: 'How do you prevent sensitive company data from leaking into public AI models?',
        a: 'We deploy inside your private cloud VPC (Azure OpenAI, AWS Bedrock, Google Vertex AI or self-hosted open-weights models) with role-based access control and PII redaction.',
      },
      {
        q: 'How fast can we validate an AI use case before committing to a full build?',
        a: 'Our structured Pilot phase delivers a working, measured Proof-of-Concept against your real data in 4 to 6 weeks with clear ROI criteria agreed upfront.',
      },
      {
        q: 'Can you augment our existing engineering team with 1–2 senior ML engineers?',
        a: 'Yes. We support single-engineer staff augmentation as well as full turnkey AI delivery pods.',
      },
    ],
  },

  'raptor-eye-cybersecurity': {
    metaTitle: 'Raptor Eye SIEM, SOAR & VAPT Cybersecurity | AbSol',
    metaDescription:
      'Unified SIEM, SOAR, threat intelligence and VAPT services for regulated enterprises — 24/7 detection, rapid triage and audit-ready compliance evidence.',
    eyebrow: 'Global cybersecurity platform',
    title: 'Raptor Eye — Unified SIEM, SOAR & VAPT',
    highlight: 'Raptor Eye',
    intro:
      'Protect critical cloud, network and application infrastructure with Raptor Eye — uniting real-time SIEM log correlation, automated SOAR playbooks, threat intelligence and senior manual penetration testing.',
    localUseCase: {
      heading: 'Consolidating fragmented security alerts into 24/7 automated SOC triage',
      scenario:
        'A multi-region financial services firm struggled with 12,000+ noisy daily alerts across firewalls, cloud workloads and endpoints, causing slow incident triage and audit findings.',
      outcome:
        'Deploying Raptor Eye with tuned correlation rules and automated SOAR containment cut false positives by 74% and reduced mean-time-to-respond (MTTR) from hours to under 12 minutes.',
    },
    localIntegrations: ['Microsoft Sentinel & Entra ID', 'AWS CloudTrail & GuardDuty', 'Fortinet, Palo Alto & Cisco', 'CrowdStrike & SentinelOne', 'Syslog / CEF / OpenTelemetry', 'Jira & ServiceNow'],
    engagementModel: {
      heading: 'Platform licensing, managed SOC or standalone VAPT',
      delivery: 'Flexible cloud or on-premises Raptor Eye deployment paired with senior security engineers.',
      supportHours: '24/7 SOC monitoring and incident escalation with dedicated security advisory.',
      pricingModel: 'Annual platform subscription, managed SOC retainer, or fixed-scope VAPT engagement.',
    },
    complianceNote:
      'ISO/IEC 27001:2022 certified company — Raptor Eye is engineered to help enterprises generate continuous audit evidence aligned with ISO 27001, SOC 2, NCA ECC and APRA CPS 234 controls.',
    localFaqs: [
      {
        q: 'Can Raptor Eye deploy on-premises for strict data-sovereignty requirements?',
        a: 'Yes. Raptor Eye supports full on-premises, private-cloud and hybrid deployment models so sensitive security logs never leave your jurisdiction.',
      },
      {
        q: 'How does manual VAPT differ from automated vulnerability scanning?',
        a: 'Automated scanners catch known CVEs, while our certified penetration testers manually test business-logic flaws, privilege escalation, API abuse and chained exploits — delivering reproducible PoCs and remediation verification.',
      },
      {
        q: 'Does Raptor Eye integrate with our existing firewalls, EDR and cloud accounts?',
        a: 'Yes. It ingests telemetry via native connectors, APIs and Syslog/CEF from AWS, Azure, GCP, Fortinet, Palo Alto, Cisco, CrowdStrike and custom enterprise apps.',
      },
      {
        q: 'Can we start with a standalone VAPT assessment before adopting the full platform?',
        a: 'Yes. Many organisations start with a scoped web, API or network VAPT engagement to establish their security baseline first.',
      },
    ],
  },

  'visage-erp': {
    metaTitle: 'Visage ERP — Modular Enterprise ERP Platform | AbSol',
    metaDescription:
      'Modular enterprise ERP uniting finance, procurement, multi-warehouse inventory, HR and automated workflows — cloud or on-premises with rapid customisation.',
    eyebrow: 'Global enterprise ERP',
    title: 'Visage ERP — Modular Enterprise Resource Planning',
    highlight: 'Visage ERP',
    intro:
      'Run finance, procurement, inventory, HR and custom operational workflows on one unified ERP platform — engineered for fast rollout, clean API integration and zero vendor lock-in.',
    localUseCase: {
      heading: 'Replacing 5 disconnected spreadsheets and legacy tools across multi-country entities',
      scenario:
        'A regional trading and services group with four operating subsidiaries faced 15-day month-end closes due to separate accounting, warehouse and HR systems.',
      outcome:
        'Rolling out Visage ERP in modular phases unified multi-currency ledgers, procurement approvals and live warehouse balances — cutting month-end close to 3 days.',
    },
    localIntegrations: ['REST & Webhook APIs', 'Banking & Payment Gateways', 'Barcode & RFID Warehouse Scanners', 'Biometric Attendance Terminals', 'Power BI & SQL Data Warehouses', 'e-Commerce & POS'],
    engagementModel: {
      heading: 'Modular implementation tailored to your operations',
      delivery: 'Start with core Finance + Inventory or Procurement and activate additional modules as you grow.',
      supportHours: 'Dedicated implementation leads with SLA-backed ongoing support across global time zones.',
      pricingModel: 'Flexible perpetual on-premises licence or predictable annual cloud subscription without per-transaction lock-in.',
    },
    complianceNote:
      'ISO/IEC 27001:2022 & ISO 9001:2015 certified delivery — role-based financial controls, multi-currency tax engines and full immutable audit logs.',
    localFaqs: [
      {
        q: 'Can we adopt Visage ERP module by module instead of a risky big-bang migration?',
        a: 'Yes. Visage ERP is modular — you can launch Finance, Inventory, Procurement or HR first and phase in other departments without disrupting ongoing operations.',
      },
      {
        q: 'Does Visage ERP support multi-company and multi-currency consolidation?',
        a: 'Yes. It supports multiple legal entities, inter-company transactions, multi-currency accounting and consolidated management dashboards.',
      },
      {
        q: 'Can it be customised for industry-specific approval workflows?',
        a: 'Yes. Unlike rigid off-the-shelf ERPs, our engineering team tailors workflows, reports and API integrations directly to your operational processes.',
      },
      {
        q: 'Is cloud or on-premises hosting supported?',
        a: 'Both. Deploy in your preferred cloud (AWS, Azure, GCP) or inside your private on-premises data centre.',
      },
    ],
  },
};
