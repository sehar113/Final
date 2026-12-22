// Phase 1 high-intent editorial guides (EN + AR) supporting Absolute Solutions'
// Saudi-first, Pakistan core, and Global niche SEO & AEO content architecture.
// Every guide links directly back to its canonical service page and uses accurate
// compliance language ("supports" / "aligns with" — never false regulatory endorsements).

const ALL_EN_GUIDES = [
  // ---------------------------------------------------------------------------
  // 1. ZATCA Phase 2 E-Invoicing Integration Guide (Saudi Arabia — Pillar)
  // ---------------------------------------------------------------------------
  {
    slug: 'zatca-phase-2-e-invoicing-integration-guide',
    type: 'Pillar Guide',
    region: 'sa',
    title: 'ZATCA Phase 2 E-Invoicing Integration Guide for Saudi Enterprises',
    metaTitle: 'ZATCA Phase 2 E-Invoicing Integration Guide (KSA) | AbSol',
    metaDescription:
      'Technical guide to ZATCA Phase 2 (Fatoora) integration in Saudi Arabia: UBL 2.1 XML, CSID onboarding, B2B clearance, B2C reporting and ERP middleware.',
    updated: '2026-12-01',
    reviewedRegulator: 'Reviewed against ZATCA Phase 2 (Integration Phase) technical specifications',
    author: {
      name: 'Tariq Al-Harbi',
      role: 'Principal Solutions Architect — Riyadh',
      bio: 'Leads ERP integration and financial compliance engineering for enterprise clients across Riyadh, Jeddah, and Dammam at Absolute Solutions.',
    },
    shortAnswer:
      'ZATCA Phase 2 (the Integration Phase) requires Saudi VAT-registered businesses to connect their ERP, billing, or POS systems directly to the Fatoora platform using UBL 2.1 XML invoices signed with a Cryptographic Stamp (CSID). Standard B2B tax invoices must be cleared in real time before reaching the buyer, while simplified B2C invoices must be reported within 24 hours of issuance.',
    targetService: {
      label: 'Explore Billing & VAT Automation in Saudi Arabia',
      href: '/software-development/custom-software',
    },
    checklist: [
      'Confirm your ZATCA wave eligibility date and register each ERP instance or POS terminal as a distinct EGS (E-Invoice Generation Solution) unit in the Fatoora portal.',
      'Generate an ECDSA (secp256k1) key pair and Certificate Signing Request (CSR) per EGS unit, then complete Compliance CSID checks before requesting the Production CSID.',
      'Implement UBL 2.1 XML serialization with mandatory KSA extensions: UUID, Invoice Counter Value (ICV), Previous Invoice Hash (PIH), and Arabic/English line-item fields.',
      'Separate B2B Clearance API workflows (synchronous stamping prior to buyer delivery) from B2C Reporting API workflows (signed locally with Phase 2 TLV QR code and submitted within 24 hours).',
      'Enforce immutable audit trails, credit/debit note references (billing reference ID and reason codes), and 6-year archival aligned with Saudi VAT and PDPL data residency expectations.',
      'Build automated retry queues, Fatoora warning/error reconciliation dashboards, and certificate renewal alerts ahead of CSID expiration.',
    ],
    sections: [
      {
        h: 'Phase 1 vs. Phase 2: What Actually Changes in Your ERP',
        p: [
          'Phase 1 (Generation Phase) only required Saudi taxpayers to issue structured electronic invoices containing a basic five-tag QR code and prohibit unauthorized invoice deletion or editing. Many organizations satisfied Phase 1 with lightweight PDF templates or local ERP plugins.',
          'Phase 2 (Integration Phase) is an architectural shift. Every E-Invoice Generation Solution (EGS) must integrate over HTTPS with ZATCA’s Fatoora gateway, produce schema-valid UBL 2.1 XML (or PDF/A-3 with embedded XML), maintain a tamper-evident cryptographic hash chain across sequential invoices, and cryptographically sign payloads with a ZATCA-issued Production CSID.',
        ],
        list: [
          'B2B Standard Tax Invoices: Sent to Fatoora for synchronous Clearance before the invoice is legally valid or issued to the customer; ZATCA returns the cleared XML and stamped QR code.',
          'B2C Simplified Tax Invoices: Signed locally by the EGS using the Production CSID, printed immediately with a nine-tag Phase 2 TLV QR code, and reported asynchronously to Fatoora within 24 hours.',
          'Credit & Debit Notes (381 / 383): Must reference the original invoice number and include a structured adjustment reason; standalone invoice edits or silent cancellations are rejected.',
        ],
      },
      {
        h: 'Cryptographic Onboarding: CSR, Compliance CSID, and Production CSID',
        p: [
          'Before a single live invoice can be cleared or reported, each billing node or branch server must complete a structured cryptographic handshake with Fatoora. Treating this step as a one-off manual task often causes outages during server replacements or branch rollouts.',
          'A resilient enterprise design automates CSR generation using ZATCA’s required OIDs and secp256k1 curves, validates sample standard and simplified invoices plus credit/debit notes against the Compliance API, and securely stores the Production CSID in an HSM or encrypted secrets vault.',
        ],
        list: [
          'Generate an OTP in the Fatoora portal (Simulation first, then Production) scoped to the organization’s VAT registration number (TRN).',
          'Submit the CSR and OTP to receive a Compliance CSID (CCSID), then pass all six mandatory compliance document scenarios.',
          'Exchange the verified CCSID for a Production CSID (PCSID) and schedule proactive renewal monitoring before certificate expiry.',
        ],
      },
      {
        h: 'Integration Architecture: Direct ERP Plugin vs. Middleware Gateway',
        p: [
          'Organizations running a single modern ERP instance may be tempted to embed ZATCA XML generation directly inside ERP customizations. However, enterprises operating multiple ERPs, legacy billing platforms, hospital HIS systems, or distributed POS branches usually find that a dedicated ZATCA integration middleware layer reduces long-term risk.',
          'A decoupled billing and tax automation gateway isolates ZATCA schema updates, XML canonicalization (C14N), SHA-256 hashing, and PIH sequence locking from core ERP upgrades. Absolute Solutions builds billing and VAT automation layers designed to support ZATCA Phase 2 alongside existing Oracle, SAP, Microsoft Dynamics, Visage ERP, or custom banking platforms.',
        ],
        list: [
          'Centralized XML transformation, XSD/Schematron pre-validation, and bilingual PDF/A-3 rendering before calling Fatoora.',
          'Per-EGS sequential locking for ICV and PIH so high-concurrency batch billing never breaks the cryptographic chain.',
          'Dead-letter queues and finance exception consoles so rejected invoices (e.g., invalid buyer VAT number or rounding mismatch) are fixed and resubmitted cleanly.',
        ],
      },
      {
        h: 'Common Validation Errors That Delay Go-Live',
        p: [
          'Most Phase 2 delays occur not in API connectivity, but in data hygiene inside legacy ERP master tables. Fatoora applies strict EN 16931 and KSA-specific Schematron business rules to every XML payload.',
          'Running a two-week Simulation environment shadow run against real production invoice extracts uncovers almost all calculation and master-data gaps before your wave enforcement date.',
        ],
        list: [
          'Line-level vs. document-level VAT rounding discrepancies (BR-CO-15 / KSA-BR rules) caused by ERP discount allocation methods.',
          'Missing Saudi National Address components (building number, 4-digit postal code, district, city) or unverified 15-digit VAT TRNs on B2B customer masters.',
          'Incorrect tax category codes (S, Z, E, O) and missing exemption reason codes on zero-rated exports or VAT-exempt financial/healthcare services.',
          'Broken Previous Invoice Hash (PIH) chains triggered by multi-threaded batch jobs or database rollbacks after counter increments.',
        ],
      },
      {
        h: 'Rollout Timeline and Governance for Saudi Finance & IT Teams',
        p: [
          'For a mid-to-large Saudi enterprise with one or two billing systems, a disciplined ZATCA Phase 2 rollout typically takes 6 to 10 weeks from technical gap analysis to production cutover. Multi-entity groups with custom ERPs and retail POS fleets should plan 12 to 16 weeks.',
          'Assign clear ownership across Finance (VAT categorization, credit note policy, Fatoora portal OTP issuance) and IT/Integration (XML mapping, key management, archival, and monitoring).',
        ],
      },
    ],
    faqs: [
      {
        q: 'How do I know which ZATCA Phase 2 wave applies to my company?',
        a: 'ZATCA announces each integration wave based on annual VAT-subject revenue thresholds and notifies taxpayers through the official Fatoora portal at least six months before their mandatory integration deadline. Finance leaders should verify their exact wave window inside the ZATCA portal rather than relying solely on third-party summaries.',
      },
      {
        q: 'What is the difference between B2B Clearance and B2C Reporting in Phase 2?',
        a: 'B2B standard tax invoices must be transmitted to Fatoora in real time for clearance before you send them to the buyer; ZATCA validates, stamps, and returns the cleared XML. B2C simplified tax invoices are cryptographically signed locally by your EGS unit with a Phase 2 QR code so customers receive their receipt immediately, and the XML is reported to Fatoora within 24 hours.',
      },
      {
        q: 'Can we integrate a legacy ERP or custom billing system without replacing it?',
        a: 'Yes. A dedicated billing and tax middleware layer can ingest structured invoice data from legacy Oracle, SAP, AS/400, or custom SQL databases, convert it to UBL 2.1 XML, manage ICV/PIH hash chaining and CSID signing, communicate with Fatoora, and write the cleared XML and QR payload back to your source system.',
      },
      {
        q: 'What happens if the Fatoora API or internet connection is temporarily unavailable?',
        a: 'For B2C simplified invoices, your EGS continues issuing locally signed receipts and queues them for reporting once connectivity returns within the 24-hour window. For B2B standard invoices, your middleware should implement exponential-backoff retries, real-time alerts, and documented contingency procedures aligned with ZATCA operational guidelines.',
      },
    ],
    hasArabic: true,
    hasEnglish: true,
  },

  // ---------------------------------------------------------------------------
  // 2. NCA ECC Controls Checklist for Saudi Arabia (Saudi Arabia — Checklist)
  // ---------------------------------------------------------------------------
  {
    slug: 'nca-ecc-controls-checklist-saudi-arabia',
    type: 'Checklist',
    region: 'sa',
    title: 'NCA ECC Controls Checklist for Organizations in Saudi Arabia',
    metaTitle: 'NCA ECC Controls Checklist (Saudi Arabia) | Absolute Solutions',
    metaDescription:
      'Actionable NCA ECC-2:2024 compliance readiness checklist for Saudi organizations covering governance, defense, SIEM/SOAR monitoring, VAPT, and data residency.',
    updated: '2026-12-01',
    reviewedRegulator: 'Reviewed against NCA Essential Cybersecurity Controls (ECC-2:2024)',
    author: {
      name: 'Faisal Al-Qahtani',
      role: 'Lead Cybersecurity & GRC Architect — Riyadh',
      bio: 'Advises Saudi government entities, healthcare networks, and private enterprises on NCA ECC readiness, SOC architecture, and Raptor Eye deployments.',
    },
    shortAnswer:
      'The National Cybersecurity Authority’s Essential Cybersecurity Controls (NCA ECC-2:2024) establish the baseline security requirements for government agencies, critical national infrastructure, and private-sector entities operating in Saudi Arabia. Achieving and sustaining alignment requires structured evidence across four core domains—Cybersecurity Governance, Defense, Resilience, and Third-Party/Cloud Computing—backed by continuous SIEM monitoring, vulnerability management, and in-Kingdom data residency.',
    targetService: {
      label: 'Explore NCA ECC compliance assessment & managed SOC',
      href: '/cybersecurity/soc-management',
    },
    checklist: [
      'Establish formal cybersecurity governance: designate a cybersecurity function independent of IT operations, approve board-level policies, and conduct annual risk assessments aligned with ECC Domain 1.',
      'Maintain an up-to-date asset inventory covering endpoints, servers, network devices, cloud workloads, and business applications with assigned owners and classification tiers.',
      'Enforce Identity & Access Management (IAM) controls: MFA for all privileged and remote accounts, RBAC least privilege, quarterly access reviews, and PAM session recording.',
      'Centralize security telemetry in a SIEM/SOAR platform with 12+ months of tamper-evident log retention, correlation rules for Saudi threat patterns, and defined incident response playbooks.',
      'Execute recurring vulnerability assessments and independent penetration testing (VAPT) on internet-facing and critical internal systems, tracking remediation against risk-based SLAs.',
      'Verify in-Kingdom data hosting, strong encryption (TLS 1.2+/1.3 in transit, AES-256 at rest), and third-party vendor cybersecurity clauses before onboarding cloud or outsourcing partners.',
    ],
    sections: [
      {
        h: 'Understanding the Four NCA ECC-2:2024 Domains',
        p: [
          'The updated NCA ECC-2:2024 framework streamlines the baseline controls into four core domains (moving Industrial Control Systems into its dedicated OTCC standard while keeping cloud and third-party assurance tightly integrated). Organizations must demonstrate both policy documentation and verifiable technical implementation for every applicable subdomain.',
          'Auditors evaluate maturity across documented policies, operational evidence (tickets, logs, scan reports), and periodic management reviews—meaning paper policies without operational telemetry will fail formal assessments.',
        ],
        list: [
          'Domain 1 — Cybersecurity Governance: Strategy, steering committee, policies, roles and responsibilities, risk management, IT project security, audit, and cybersecurity awareness.',
          'Domain 2 — Cybersecurity Defense: Asset management, IAM, system hardening, email and web protection, network segmentation, mobile/BYOD security, cryptography, backup/recovery, vulnerability management, penetration testing, and event log monitoring.',
          'Domain 3 — Cybersecurity Resilience: Business continuity integration, disaster recovery testing, and incident response readiness for cyber disruptions.',
          'Domain 4 — Third-Party & Cloud Computing Cybersecurity: Vendor risk due diligence, contractual security clauses, cloud hosting compliance, and in-Kingdom data residency controls.',
        ],
      },
      {
        h: 'Closing the Biggest Technical Gaps: SIEM, VAPT, and Patch Governance',
        p: [
          'Across gap assessments in Riyadh, Jeddah, and the Eastern Province, three technical areas account for the majority of non-conformity findings: fragmented log collection, ad-hoc vulnerability scanning, and unmonitored privileged access.',
          'Deploying a unified security platform such as Raptor Eye helps engineering and SOC teams consolidate SIEM log ingestion, automated SOAR containment playbooks, and continuous vulnerability visibility—providing auditors with structured evidence mapped to NCA ECC controls.',
        ],
        list: [
          'Log coverage: Ingest Active Directory, firewall, WAF, database audit, VPN, EDR, and critical ERP/banking application logs into one immutable repository.',
          'Penetration testing cadence: Combine automated authenticated vulnerability scanning (monthly) with manual grey-box/black-box VAPT on critical assets (at least semi-annually or after major releases).',
          'Remediation SLAs: Track critical CVEs to closure within 7–14 days with documented compensating controls if legacy systems require maintenance windows.',
        ],
      },
      {
        h: 'Data Residency, Cloud Controls (CCC), and PDPL Overlap',
        p: [
          'Organizations hosting workloads in the cloud must also evaluate NCA’s Cloud Cybersecurity Controls (CCC) alongside ECC and Saudi Arabia’s Personal Data Protection Law (PDPL). Hosting regulated or personal data outside the Kingdom without valid legal basis or cloud classification approval creates immediate audit blockers.',
          'Map every application’s data flows, backup targets, and support-team access paths so offshore or vendor engineers never pull unmasked production data outside approved environments.',
        ],
        list: [
          'Host production databases, SIEM archives, and disaster-recovery replicas inside Saudi Arabia (on-premises or KSA cloud regions).',
          'Enforce data masking or synthetic datasets in non-production QA and staging environments.',
          'Align incident notification workflows with both NCA cyber incident reporting timelines and SDAIA PDPL personal-data breach requirements.',
        ],
      },
      {
        h: 'How to Run a 90-Day NCA ECC Readiness Program',
        p: [
          'Trying to remediate every control simultaneously stalls IT teams. A phased 90-day program sequences quick governance wins alongside high-impact technical controls so leadership can track measurable compliance uplift every two weeks.',
          'Absolute Solutions—an ISO/IEC 27001:2022 and ISO 9001:2015 certified delivery organization—supports Saudi enterprises through gap analysis, Raptor Eye SIEM/SOAR deployment, VAPT execution, and evidence-pack preparation ahead of external audits.',
        ],
        list: [
          'Days 1–30 (Baseline & Governance): Run a clause-by-clause ECC gap assessment, finalize asset inventory, ratify policies, and close quick IAM wins (MFA, admin cleanup).',
          'Days 31–60 (Defense & Visibility): Onboard critical log sources to SIEM, segment flat networks, harden endpoints/servers, and execute baseline VAPT.',
          'Days 61–90 (Resilience & Evidence): Test immutable backups and tabletop incident response drills, verify vendor contracts, and assemble an auditor-ready evidence matrix.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Who must comply with NCA Essential Cybersecurity Controls (ECC) in Saudi Arabia?',
        a: 'NCA ECC is mandatory for Saudi government ministries, agencies, public institutions, government-owned companies, and private-sector organizations operating Critical National Infrastructure (CNI). Many private enterprises and technology vendors also adopt ECC alignment to qualify for government tenders and enterprise supply chains.',
      },
      {
        q: 'How does NCA ECC relate to SAMA CSF and NCA CCC?',
        a: 'NCA ECC defines the national baseline across Saudi Arabia. Regulated financial institutions follow the SAMA Cyber Security Framework (CSF), which overlaps heavily with ECC while adding banking-specific controls, and organizations using cloud services align with NCA Cloud Cybersecurity Controls (CCC) in addition to ECC.',
      },
      {
        q: 'Does deploying a SIEM or cybersecurity tool automatically make us NCA ECC compliant?',
        a: 'No. Technology platforms like Raptor Eye significantly accelerate technical compliance in logging, threat detection, vulnerability tracking, and incident response, but full NCA ECC alignment also requires documented governance, risk management, IAM enforcement, staff awareness, and independent verification.',
      },
      {
        q: 'How long must security logs be retained under NCA ECC?',
        a: 'NCA ECC requires organizations to retain cybersecurity event logs for a minimum of 12 months (with longer retention for specific regulated sectors or forensic requirements), stored securely with integrity protection and synchronized timestamps (NTP).',
      },
    ],
    hasArabic: true,
    hasEnglish: true,
  },

  // ---------------------------------------------------------------------------
  // 3. How to Choose an Inventory Management System in Saudi Arabia (Buyer Guide)
  // ---------------------------------------------------------------------------
  {
    slug: 'how-to-choose-inventory-management-system-saudi-arabia',
    type: 'Buyer Guide',
    region: 'sa',
    title: 'How to Choose an Inventory Management System in Saudi Arabia',
    metaTitle: 'How to Choose an Inventory System in Saudi Arabia | AbSol',
    metaDescription:
      'Buyer’s guide to choosing an inventory system in Saudi Arabia: Arabic/English RTL UX, multi-warehouse stock, barcode/RFID and ZATCA billing links.',
    updated: '2026-12-01',
    reviewedRegulator: null,
    author: {
      name: 'Tariq Al-Harbi',
      role: 'Principal Solutions Architect — Riyadh',
      bio: 'Advises Saudi distributors, healthcare suppliers, and multi-branch retailers on ERP, warehouse automation, and bilingual business application architecture.',
    },
    shortAnswer:
      'To choose the right inventory management system in Saudi Arabia, evaluate five non-negotiable criteria: true bilingual Arabic/English RTL usability for warehouse staff, multi-branch stock visibility across regions (Riyadh, Jeddah, Dammam), mobile barcode/RFID scanning with batch/expiry tracking, clean API integration with ZATCA Phase 2 billing and ERP accounting, and flexible on-premises or in-Kingdom hosting.',
    targetService: {
      label: 'Explore Inventory Management System in Saudi Arabia',
      href: '/software-development/custom-software',
    },
    checklist: [
      'Verify native Arabic (RTL) and English (LTR) interfaces across web dashboards, handheld barcode scanners, and printed delivery notes—not bolt-on translations.',
      'Confirm multi-warehouse and inter-branch transfer workflows with in-transit stock tracking, approval hierarchies, and automated reorder points.',
      'Check lot/batch, serial number, and FEFO (First-Expired, First-Out) tracking if you handle pharmaceuticals, food, electronics, or regulated industrial parts.',
      'Validate pre-built or REST API integration with your accounting ERP, procurement workflow, and ZATCA Phase 2 e-invoicing layer to eliminate double entry.',
      'Test offline-capable mobile scanning for barcode/QR/RFID receiving, put-away, picking, and cycle counts in low-connectivity warehouse zones.',
      'Compare 3-year Total Cost of Ownership (licensing, customization, barcode hardware, Arabic staff training, and local Riyadh/KSA support SLAs).',
    ],
    sections: [
      {
        h: 'Why Generic Global Inventory SaaS Often Struggles in Saudi Warehouses',
        p: [
          'Many Saudi distributors, contractors, and retail groups start with off-the-shelf US or European inventory SaaS tools and run into friction within six months. Warehouse supervisors and drivers frequently need seamless Arabic RTL screens alongside English finance reports, while tax and procurement teams require Hijri/Gregorian date support and strict 15% VAT reconciliation.',
          'In addition, enterprises serving government, healthcare, or defense supply chains often require in-Kingdom data residency or on-premises deployment—options many foreign multi-tenant SaaS vendors cannot support.',
        ],
        list: [
          'Bilingual SKU catalogs, pick lists, Goods Received Notes (GRNs), and delivery challans rendered cleanly in both Arabic and English.',
          'Support for multi-unit conversions (pallets, cartons, boxes, pieces) and weighted-average or FIFO costing aligned with SOCPA accounting practices.',
          'Deployment flexibility: on-premises Saudi data centers, private KSA cloud, or hybrid multi-branch setups.',
        ],
      },
      {
        h: 'Core Functional Capabilities to Score During Vendor Demos',
        p: [
          'Avoid judging software by static slide decks. Run a scripted demo using 10 of your real SKUs, a split purchase order, a damaged return, and an inter-warehouse transfer between Riyadh and Jeddah.',
          'High-performing systems give operations leaders real-time stock accuracy above 98% while reducing manual spreadsheet reconciliation between procurement, warehouse, and finance.',
        ],
        list: [
          'Inbound receiving & quality inspection: Three-way matching against Purchase Orders (POs), partial receipts, quarantine bins, and automated barcode label printing.',
          'Traceability: Serialized warranty tracking, batch/lot recall reports, and automated expiry alerts (30/60/90 days) for FEFO picking.',
          'Replenishment intelligence: Dynamic min/max levels, lead-time aware reorder alerts, and dead-stock/slow-moving aging analytics.',
          'Cycle counting: Blind mobile stock counts with variance approval workflows so you don’t have to shut down warehouses for annual audits.',
        ],
      },
      {
        h: 'ERP, Procurement, and ZATCA Billing Integration Architecture',
        p: [
          'Inventory does not live in isolation. Every Goods Received Note affects accounts payable, every stock issuance impacts project or branch cost centers, and every sales dispatch triggers a ZATCA Phase 2 compliant tax invoice.',
          'Before signing a contract, verify whether the inventory platform exposes clean REST APIs and webhooks—or ships as part of an integrated suite covering procurement automation, document archiving, and VAT billing—so stock movements post automatically to your general ledger.',
        ],
      },
      {
        h: 'Evaluating Total Cost of Ownership (TCO) and Local Delivery Support',
        p: [
          'Per-user cloud pricing looks inexpensive in year one but escalates rapidly when you add warehouse pickers, branch managers, barcode terminals, and custom Arabic reports. Evaluate 3-year TCO across software licensing, ERP integration engineering, handheld hardware, and post-go-live support.',
          'Partnering with a vendor that maintains an established local presence in Riyadh alongside dedicated engineering teams ensures on-site warehouse discovery, smooth Arabic/English user training, and rapid response during peak seasonal cycles like Ramadan and year-end stocktakes.',
        ],
        list: [
          'Ask for fixed-scope implementation milestones covering data cleansing, SKU migration, barcode hardware pairing, and parallel run sign-off.',
          'Verify response SLAs during Saudi business days (Sunday–Thursday) and on-site availability for multi-branch rollouts.',
          'Ensure you retain full database ownership and export rights without restrictive vendor lock-in.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How long does it take to deploy an enterprise inventory management system in Saudi Arabia?',
        a: 'A single-warehouse deployment with standard barcode workflows typically goes live in 4 to 6 weeks. Multi-branch rollouts involving ERP integration, historical SKU cleansing, and custom approval hierarchies usually take 8 to 14 weeks.',
      },
      {
        q: 'Should we choose cloud SaaS or on-premises hosting for inventory software in KSA?',
        a: 'Cloud hosting in Saudi regions works well for distributed retail and distribution teams needing fast branch onboarding. On-premises or private KSA cloud hosting is preferred by government entities, healthcare providers, and large industrial groups with strict data residency or internal network security policies.',
      },
      {
        q: 'Does an inventory management system need to be directly integrated with ZATCA?',
        a: 'ZATCA Phase 2 applies to tax invoices and credit/debit notes rather than internal stock transfers. However, your inventory system should integrate tightly with your ZATCA-enabled billing or ERP module so dispatched quantities, VAT rates, and customer returns stay 100% synchronized with cleared invoices.',
      },
      {
        q: 'What barcode or RFID hardware works best for Saudi warehouses?',
        a: 'Rugged Android handheld terminals (such as Zebra or Honeywell) paired with thermal transfer label printers work reliably in high-heat logistics environments. Choose software that supports standard 1D/2D barcodes (Code 128, GS1-128, QR) and optional UHF RFID without proprietary hardware lock-in.',
      },
    ],
    hasArabic: true,
    hasEnglish: true,
  },

  // ---------------------------------------------------------------------------
  // 4. IBM Maximo 7.6 to MAS Migration Guide (Global — Pillar)
  // ---------------------------------------------------------------------------
  {
    slug: 'ibm-maximo-to-mas-migration-guide',
    type: 'Pillar Guide',
    region: 'global',
    title: 'IBM Maximo 7.6 to MAS 8/9 Migration Guide: Architecture, Licensing & Cutover',
    metaTitle: 'IBM Maximo 7.6 to MAS Migration Guide | Absolute Solutions',
    metaDescription:
      'Engineering guide to migrating IBM Maximo 7.6.1 to Maximo Application Suite (MAS 8/9) on OpenShift: AppPoints, MIF/BIRT remediation and cutover.',
    updated: '2026-12-01',
    reviewedRegulator: null,
    author: {
      name: 'Salman Ahmed',
      role: 'Head of Enterprise Delivery — Lahore',
      bio: 'Directs enterprise EAM, IBM Maximo, WebSphere/ACE middleware, and global delivery engagements for utilities, oil & gas, and infrastructure operators.',
    },
    shortAnswer:
      'Migrating from IBM Maximo 7.6.1 (which reached End of Support on September 30, 2025) to IBM Maximo Application Suite (MAS 8/9) is a platform modernization onto Red Hat OpenShift rather than an in-place patch. A low-risk migration requires auditing Java customizations and BIRT reports, right-sizing AppPoints licensing, upgrading the database schema through the MAS Manage upgrade utility, and executing rehearsed weekend cutovers.',
    targetService: {
      label: 'Explore Enterprise Integration & IBM Maximo services',
      href: '/software-development/enterprise-integration',
    },
    checklist: [
      'Audit your Maximo 7.6.1 environment: inventory all Java MBO customizations, Automation Scripts, BIRT reports, MIF integrations, and add-ons (Spatial, Calibration, HSE, Utilities).',
      'Right-size MAS AppPoints licensing by classifying concurrent vs. authorized users and deciding which MAS modules (Manage, Mobile, Monitor, Health, Predict) deploy in Phase 1 vs. Phase 2.',
      'Select your Red Hat OpenShift deployment topology: on-premises OCP, hyperscaler-managed OpenShift (ROSA on AWS, ARO on Azure), or IBM-managed MAS SaaS.',
      'Refactor unsupported Java customizations into Automation Scripts or REST APIs and replace deprecated WebSphere-bound integrations with modern JSON/REST or IBM App Connect Enterprise flows.',
      'Run at least two full dress-rehearsal database upgrades (Oracle, Db2, or SQL Server) to benchmark downtime windows and validate data integrity.',
      'Retrain planners, technicians, and system administrators on the MAS Graphite/Role-Based Applications, Maximo Mobile, and OpenShift operator operations.',
    ],
    sections: [
      {
        h: 'Why Maximo 7.6.1 to MAS Is an Architectural Re-Platforming',
        p: [
          'IBM Maximo 7.6.1 reached standard End of Support in September 2025, leaving asset-intensive organizations in energy, utilities, transportation, manufacturing, and healthcare facing rising extended-support costs and unpatched middleware exposure. Moving to Maximo Application Suite (MAS 8.x / MAS 9) shifts Maximo from traditional WebSphere Application Server VMs into containerized microservices orchestrated by Red Hat OpenShift.',
          'Core Maximo EAM now runs as Maximo Manage inside MAS, unified under a single suite-level identity layer (MAS Core) with optional modules for Mobile, Monitor (IoT), Health, Predict, and Visual Inspection. Treating this move like a routine fix-pack upgrade is the single biggest reason migrations stall.',
        ],
        list: [
          'Infrastructure shift: WebSphere ND / WebLogic VMs are replaced by Red Hat OpenShift Container Platform (OCP) operators and pods.',
          'Database continuity: Your core Maximo database (Oracle, IBM Db2, or Microsoft SQL Server) is upgraded in place or via cloned migration rather than rebuilt from scratch.',
          'Identity & SSO: User authentication moves to MAS Core with SAML 2.0 / OIDC / LDAP synchronization.',
        ],
      },
      {
        h: 'Licensing & Cost Control: Modeling AppPoints Before You Commit',
        p: [
          'MAS replaces legacy Authorized/Concurrent Maximo user licenses with a shared pool of AppPoints. Every user tier (Self-Service, Limited, Base, Premium) and add-on application draws a defined number of AppPoints when active or reserved.',
          'Before finalizing your renewal, extract 12 months of Maximo login history to identify dormant accounts, occasional approvers who qualify for Self-Service/Limited tiers, and peak concurrency patterns. Accurate AppPoints modeling routinely saves enterprises 15%–30% on annual subscription spend.',
        ],
      },
      {
        h: 'Customization, MIF Integration, and BIRT Report Remediation',
        p: [
          'Decades-old Maximo 7.x instances often carry hundreds of Java MBO extensions, custom JSPs, direct SQL triggers, and legacy SOAP/flat-file interfaces. While MAS Manage retains strong backward compatibility for Automation Scripts and standard MBO configurations, heavily coupled Java classes and WebSphere-specific libraries must be refactored.',
          'Adopt a “clean-core” rule during migration: retire unused customizations, convert legacy Java hooks to Jython/JavaScript Automation Scripts where feasible, and modernize high-volume ERP interfaces (SAP, Oracle Fusion) onto REST/JSON or IBM App Connect.',
        ],
        list: [
          'Java & UI audit: Review custom class files against MAS Manage’s updated Java runtime and Liberty-based container image.',
          'Maximo Integration Framework (MIF): Re-test JMS queues (now Kafka or Liberty messaging options), cron tasks, and inbound/outbound endpoints.',
          'Reporting: Validate custom BIRT reports, update deprecated JDBC/data-source hooks, and archive unused reports prior to UAT.',
        ],
      },
      {
        h: 'Phased Migration Roadmap & Zero-Surprise Cutover',
        p: [
          'A disciplined Maximo 7.6.1 to MAS 9 migration for a mid-to-large enterprise runs 4 to 7 months across four gates: Discovery & Architecture (4–6 weeks), OpenShift & MAS Sandbox Provisioning (4 weeks), Remediation & Iterative Upgrade Testing (8–12 weeks), and UAT, Training & Cutover (4–6 weeks).',
          'Absolute Solutions provides dedicated Maximo functional consultants, MAS/OpenShift DevOps engineers, and QA automation specialists who support global clients through assessment, code remediation, rehearsed cutover, and 24/7 post-go-live AMS.',
        ],
        list: [
          'Phase 1 (Lift & Modernize): Upgrade core Maximo 7.6.1 to MAS Manage first to exit EOS risk quickly without overloading maintenance teams with simultaneous process redesign.',
          'Phase 2 (Value Expansion): Roll out Maximo Mobile, Health scoring, and IoT Monitor integrations after Manage stabilizes in production.',
          'Cutover discipline: Automate runbooks for DB backup, schema upgrade, smoke testing, and rollback criteria within a fixed 24–48 hour weekend window.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can we migrate directly from Maximo 7.6.0 or 7.6.1 to MAS 9?',
        a: 'Supported upgrade paths require bringing older 7.6.0.x instances up to a supported 7.6.1.2/7.6.1.3 interim baseline (or executing a staged database upgrade) before running the MAS Manage upgrade utility. A technical discovery audit maps the cleanest path for your exact database and industry solution versions.',
      },
      {
        q: 'Do we need in-house Red Hat OpenShift expertise to run MAS?',
        a: 'If you self-host MAS on-premises or on AWS/Azure, your team (or a managed service partner) must handle OpenShift cluster upgrades, operator patching, certificate rotation, and storage backups. Organizations without Kubernetes staff can either engage a managed MAS partner or evaluate IBM-managed MAS SaaS.',
      },
      {
        q: 'What happens to our existing Automation Scripts and Maximo data?',
        a: 'Work order history, asset hierarchies, PM schedules, inventory balances, and most standard Automation Scripts migrate forward into MAS Manage. Scripts that invoke deprecated Java classes or custom UI elements require targeted refactoring during the sandbox upgrade phase.',
      },
      {
        q: 'How much downtime should we plan for the production cutover?',
        a: 'Most well-rehearsed production cutovers fit inside a 24 to 48 hour weekend window, depending on database size (especially attachments/DOCLINKS and audit tables), network throughput, and the number of dress rehearsals completed beforehand.',
      },
    ],
    hasArabic: false,
    hasEnglish: true,
  },

  // ---------------------------------------------------------------------------
  // 5. FBR E-Invoicing & POS Integration Guide for Pakistan (Pakistan — Pillar)
  // ---------------------------------------------------------------------------
  {
    slug: 'fbr-e-invoicing-pos-integration-pakistan',
    type: 'Pillar Guide',
    region: 'pk',
    title: 'FBR Digital Invoicing & POS Integration Guide for Pakistani Businesses',
    metaTitle: 'FBR Digital Invoicing & POS Integration Guide (PK) | AbSol',
    metaDescription:
      'Technical guide to FBR Digital Invoicing and Tier-1 POS integration in Pakistan: PRAL/IRIS APIs, Fiscal Invoice Numbers, QR codes and ERP sync.',
    updated: '2026-12-01',
    reviewedRegulator: 'Reviewed against FBR Digital Invoicing & Tier-1 POS integration rules',
    author: {
      name: 'Salman Ahmed',
      role: 'Head of Enterprise Delivery — Lahore',
      bio: 'Leads financial software engineering, ERP integration, and tax automation delivery from Absolute Solutions’ Lahore Engineering Center.',
    },
    shortAnswer:
      'Under Pakistan’s Sales Tax Rules and progressive FBR SRO mandates, notified corporate sectors and Tier-1 retailers must transmit sales invoices electronically to FBR’s Digital Invoicing / PRAL gateway in real time. Compliant systems authenticate via bearer tokens, submit structured JSON payloads containing HS codes, buyer NTN/CNIC, and sales tax breakdowns, and print the FBR-returned Fiscal Invoice Number and verifiable QR code on every customer receipt or B2B invoice.',
    targetService: {
      label: 'Explore Billing & Tax Automation in Pakistan',
      href: '/software-development/custom-software',
    },
    checklist: [
      'Verify your company’s current applicability under FBR Tier-1 POS rules and Digital Invoicing SROs (FMCG, corporate supply chain, hospitality, retail, and notified sectors).',
      'Obtain PRAL/IRIS Sandbox and Production API credentials (POSID / Bearer Token) through your authorized FBR IRIS account.',
      'Cleanse ERP master data: map every product SKU to valid 8-digit PCT/HS codes, validate buyer NTN/STRN or CNIC numbers, and configure Sales Tax, Further Tax, and Extra Tax rules.',
      'Implement real-time JSON posting to FBR’s invoice endpoint with instant persistence of the returned FBR Fiscal Invoice Number and printable verification QR code.',
      'Handle credit/debit notes, invoice cancellations, and provincial sales tax on services (PRA, SRB, KPRA, BRA) cleanly across multi-province branches.',
      'Build offline resilient queueing, reconciliation logs against monthly Sales Tax returns (Annex-C), and automated alert monitoring for API validation rejections.',
    ],
    sections: [
      {
        h: 'FBR Tier-1 POS vs. Digital Invoicing: Scope & Architecture',
        p: [
          'Pakistan’s Federal Board of Revenue (FBR) first rolled out real-time fiscalization for Tier-1 retailers via the POS IMS (Point of Sale Invoicing Management System) and has progressively expanded mandatory Digital Invoicing across corporate manufacturers, distributors, importers, and wholesalers through successive SRO notifications.',
          'While Tier-1 POS focuses on high-frequency retail checkouts (often using local fiscal controllers or direct HTTPS posting), FBR’s Digital Invoicing API targets B2B and corporate ERP billing—directly linking issued sales invoices with IRIS sales tax filing workflows.',
        ],
        list: [
          'Real-time validation: Invoices are posted via HTTPS REST JSON to PRAL/FBR endpoints with bearer-token authentication.',
          'Mandatory receipt artifacts: Each validated invoice receives a unique FBR Invoice Number and QR code verifiable through the FBR Tax Asaan mobile app.',
          'Direct tax return alignment: Reported digital invoices feed into monthly Sales Tax reconciliation, reducing Annex-C mismatches and buyer input-tax disputes.',
        ],
      },
      {
        h: 'Technical API Payload & Master Data Prerequisites',
        p: [
          'Most FBR integration failures stem from incomplete ERP product and customer master data rather than API coding. Before pushing invoices into FBR’s sandbox, finance and IT teams must align tax calculation logic with FBR’s exact field schemas.',
        ],
        list: [
          'Item taxonomy: Valid 8-digit HS/PCT codes, unit of measurement (UoM) codes matching FBR reference tables, and accurate taxable vs. exempt/Third Schedule MRP flags.',
          'Party identification: Verified Seller STRN/NTN, Buyer NTN/STRN for registered B2B customers, or 13-digit CNIC for unregistered threshold transactions.',
          'Tax granularity: Explicit separation of Standard Sales Tax (18%), Reduced Rate / SRO schedules, Further Tax (for unregistered buyers), FED, and line-level discounts.',
          'Credit & Debit notes: Structured return/adjustment invoice types linked back to the original FBR invoice reference.',
        ],
      },
      {
        h: 'Handling Multi-Branch Retail, Legacy ERPs, and Provincial Tax Authorities',
        p: [
          'Pakistani enterprises frequently operate across Punjab, Sindh, KPK, and Islamabad with a mix of SAP, Oracle, Microsoft Dynamics, Odoo, or bespoke accounting software—and service businesses must also navigate provincial revenue boards (PRA, SRB, KPRA, BRA).',
          'Deploying a centralized tax-integration middleware layer—rather than hardcoding FBR calls into every branch POS terminal—keeps credentials secure, simplifies API schema updates when FBR/PRAL revises reference tables, and lets finance reconcile every branch from one dashboard.',
        ],
      },
      {
        h: 'Resilience, Offline Handling, and Audit Reconciliation',
        p: [
          'Retail counters and distribution depots in Lahore, Karachi, and Islamabad cannot freeze billing during brief ISP blips or PRAL maintenance windows. Well-engineered billing automation queues pending transactions locally with tamper-evident sequence logs, replays them automatically once connectivity recovers, and flags any rejected payloads for immediate finance review.',
          'Absolute Solutions’ Lahore engineering center delivers billing and tax automation platforms tailored to Pakistani regulatory workflows, helping enterprises reconcile ERP ledgers against FBR IRIS submissions with zero manual spreadsheet chasing.',
        ],
        list: [
          'Daily automated variance reports comparing ERP posted invoices against FBR-acknowledged fiscal numbers.',
          'Role-based exception queues for fixing invalid HS codes or unregistered buyer NTNs before month-end closing.',
          'End-to-end audit logging of raw JSON requests, FBR responses, timestamps, and user actions for tax audits.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Who is required to integrate with FBR Digital Invoicing or Tier-1 POS in Pakistan?',
        a: 'Tier-1 retailers (defined under the Sales Tax Act by criteria such as chain-store status, air-conditioned mall outlets, shop area, or electricity/card thresholds) must integrate POS systems, while FBR’s Digital Invoicing SROs progressively mandate integration for notified corporate taxpayers, FMCG companies, and B2B supply chains. Always confirm current applicability with your tax advisor against the latest FBR SROs.',
      },
      {
        q: 'Can our existing ERP or custom POS integrate with FBR without buying a new ERP?',
        a: 'Yes. A lightweight integration middleware service can extract invoice records from your existing ERP or POS database, validate HS codes and tax fields, post to FBR’s Digital Invoicing API, and return the Fiscal Invoice Number and QR image to your invoice print template.',
      },
      {
        q: 'What happens when a customer returns goods after an FBR invoice is issued?',
        a: 'You should never delete a fiscalized invoice. Instead, your billing system must issue a formal Credit Note / Sales Return payload referencing the original FBR invoice number so both your ERP ledger and FBR records stay synchronized.',
      },
      {
        q: 'How long does FBR Digital Invoicing integration typically take?',
        a: 'With clean HS code and tax master data, integrating a single ERP or POS application through sandbox testing and production cutover usually takes 3 to 6 weeks. Multi-entity groups with custom ERPs and provincial tax rules (PRA/SRB) typically require 6 to 10 weeks.',
      },
    ],
    hasArabic: false,
    hasEnglish: true,
  },

  // ---------------------------------------------------------------------------
  // 6. Offshore QA & Testing Cost and Team Models (Global — Cost Guide)
  // ---------------------------------------------------------------------------
  {
    slug: 'offshore-qa-testing-cost-and-team-models',
    type: 'Cost Guide',
    region: 'global',
    title: 'Offshore QA & Software Testing Cost Guide: Rates, Team Models & ROI',
    metaTitle: 'Offshore QA Testing Cost & Team Models (2026) | AbSol',
    metaDescription:
      'Transparent breakdown of offshore QA testing costs, engagement models (dedicated pods, staff augmentation, managed QA), automation ROI and SLAs.',
    updated: '2026-12-01',
    reviewedRegulator: null,
    author: {
      name: 'Salman Ahmed',
      role: 'Head of Enterprise Delivery — Lahore',
      bio: 'Oversees dedicated QA automation pods, performance engineering, and ISO 27001-certified offshore delivery teams serving clients in KSA, the US, UK, and Australia.',
    },
    shortAnswer:
      'Offshore QA testing typically costs between $22 and $48 per hour (or $3,200 to $7,000 per month per dedicated engineer) depending on seniority and specialization—delivering 45% to 65% savings compared to onshore US, UK, or Australian QA hires. For teams shipping continuous releases, a managed QA automation pod (combining functional, Playwright/Cypress automation, and API/performance testing) outperforms ad-hoc manual outsourcing on both defect escape rate and total release cost.',
    targetService: {
      label: 'Explore Quality Assurance & Software Testing Services',
      href: '/software-development/qa-testing',
    },
    checklist: [
      'Benchmark your current QA bottleneck: release regression hours, escaped production defects, and developer time spent writing or debugging manual tests.',
      'Choose the engagement model that matches your maturity: Staff Augmentation (you manage sprints), Dedicated QA Pod (shared Test Lead + engineers), or Outcome-Based Managed QA.',
      'Split scope cleanly across functional manual testing, CI/CD test automation (Playwright, Cypress, Selenium, Appium), API testing, and non-functional performance/security testing.',
      'Verify overlapping working hours (e.g., 4+ hours daily overlap with GCC/Europe, or structured morning/evening standups for US and Australia teams).',
      'Require ISO/IEC 27001 security hygiene: VPN/VDI access, masked test data (never raw production PII), and clean IP ownership clauses.',
      'Track concrete 90-day KPIs: automated regression coverage %, defect leakage to production, mean time to test feedback in CI, and flaky-test rate.',
    ],
    sections: [
      {
        h: '2026 Offshore QA Pricing Benchmarks by Role and Specialization',
        p: [
          'QA pricing varies dramatically based on whether you are hiring manual black-box testers or Software Development Engineers in Test (SDETs) capable of architecting CI/CD automation frameworks, API contract suites, and load testing pipelines.',
          'Comparing South Asia engineering hubs (such as Lahore) against Eastern Europe and onshore US/UK/Australia rates highlights why enterprise CTOs favor hybrid models: onshore product leadership paired with dedicated offshore QA pods.',
        ],
        list: [
          'Manual / Functional QA Engineer (Web, Mobile, ERP): ~$22–$32/hr offshore vs. $65–$95/hr onshore US/AU.',
          'QA Automation Engineer / SDET (Playwright, Cypress, Selenium, Appium, CI/CD): ~$30–$45/hr offshore vs. $90–$135/hr onshore.',
          'Performance & Security QA Specialist (JMeter, k6, OWASP/API security): ~$38–$55/hr offshore vs. $115–$160/hr onshore.',
          'Dedicated 3-Person QA Pod (1 Lead SDET + 1 Automation Engineer + 1 Functional QA): typically $10,500–$15,500/month all-in, replacing roughly $28,000–$38,000/month in fully loaded onshore headcount.',
        ],
      },
      {
        h: 'Comparing the Three Offshore QA Engagement Models',
        p: [
          'Picking the wrong commercial model is the fastest way to burn QA budget. Hourly staff augmentation works well when you already have an experienced QA Manager and CI architecture in-house, while growing product teams benefit more from a self-governing pod with built-in test leadership.',
        ],
        list: [
          'Staff Augmentation (Time & Materials): Individual QA engineers embed directly inside your Jira/Azure DevOps squads. Best for companies with strong internal QA leadership needing flexible capacity.',
          'Dedicated QA Pod (Monthly Retainer): A cohesive team (Test Lead + SDETs + Functional QA) that owns regression suites, release sign-off, and automation velocity. Best for SaaS platforms, banking apps, and ERP programs shipping bi-weekly or weekly.',
          'Project-Based / Fixed-Scope Audit: Time-boxed engagement for pre-launch UAT, performance load testing, accessibility checks, or building an initial Playwright/API automation harness.',
        ],
      },
      {
        h: 'Hidden Costs That Inflate Cheap Outsourcing Quotes',
        p: [
          'Ultra-low hourly quotes ($12–$15/hr) rarely save money over a 12-month horizon. High engineer churn, brittle UI tests that break every sprint, and poor English/domain comprehension shift hidden rework back onto your expensive senior developers.',
          'Ask prospective QA partners about engineer retention rates, test-framework maintainability (Page Object Model, API-first test pyramids), and how they prevent test-suite flakiness in GitHub Actions, GitLab CI, or Azure Pipelines.',
        ],
        list: [
          'Re-onboarding tax: Replacing a QA engineer every 4 months resets business-domain knowledge and spikes defect leakage.',
          'UI-heavy automation trap: Over-automating fragile UI paths instead of API and integration layers creates massive maintenance drag.',
          'Security & compliance gaps: Vendors lacking ISO/IEC 27001 controls can introduce data-leakage risks in banking, healthcare, or regulated KSA/EU/US workloads.',
        ],
      },
      {
        h: 'Structuring SLAs and Timezone Overlap for Global Delivery',
        p: [
          'Absolute Solutions operates an ISO/IEC 27001:2022 and ISO 9001:2015 certified Offshore Development & QA Center in Lahore alongside offices in Riyadh, Naples (FL), and Parramatta (Sydney). That footprint enables natural overlap across GCC (2-hour difference), Europe/UK (4–5 hours), Australia (4–5 hours), and structured handoffs for US East Coast squads.',
          'Establish measurable SLAs from week one so quality becomes a predictable engineering metric rather than a release-day bottleneck.',
        ],
        list: [
          'Defect Escape Rate (DER): Target under 2%–3% of total defects discovered in production after two quarters of automation maturity.',
          'CI Regression Feedback: Keep smoke suites under 15 minutes per pull request and full nightly regressions automated.',
          'Test Case & Automation Traceability: Map every automated spec directly to user stories and regulatory acceptance criteria.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How much can we realistically save by moving QA offshore?',
        a: 'Most US, UK, Australian, and GCC enterprises achieve 45% to 65% net cost savings compared to hiring equivalent full-time onshore QA engineers—even after accounting for management overhead and overlap hours—while gaining faster access to specialized automation and performance skills.',
      },
      {
        q: 'When should we invest in QA automation versus manual testing?',
        a: 'Invest in automated API and UI regression testing as soon as a product has stable core workflows and releases at least monthly. Keep exploratory testing, UX usability reviews, and brand-new experimental features manual until their flows settle.',
      },
      {
        q: 'How do offshore QA teams handle sensitive financial or healthcare test data?',
        a: 'Mature ISO 27001-certified QA centers never copy raw production PII or PHI into offshore test environments. Instead, teams use synthetic data generators, anonymized/masked staging snapshots, and VPN-restricted VDI access inside your approved cloud regions.',
      },
      {
        q: 'How fast can a dedicated offshore QA pod ramp up on our codebase?',
        a: 'A dedicated pod typically completes environment setup, test-strategy sign-off, and initial smoke testing within 1 to 2 weeks, delivering measurable automated regression coverage across your top critical user journeys within the first 30 days.',
      },
    ],
    hasArabic: false,
    hasEnglish: true,
  },
];

// =============================================================================
// Phase 1 Native Saudi Arabic Guides (RTL) — Matching EN Counterparts
// =============================================================================
const ALL_AR_GUIDES = [
  // ---------------------------------------------------------------------------
  // 1. ZATCA Phase 2 Guide (Arabic — Pillar)
  // ---------------------------------------------------------------------------
  {
    slug: 'zatca-phase-2-e-invoicing-integration-guide',
    type: 'دليل شامل',
    region: 'ar',
    title: 'دليل التكامل مع الفوترة الإلكترونية (زاتكا المرحلة الثانية) للمنشآت في السعودية',
    metaTitle: 'دليل الربط مع زاتكا المرحلة الثانية (فاتورة) | AbSol',
    metaDescription:
      'دليل تقني عملي لربط أنظمة ERP ونقاط البيع مع منصة فاتورة (المرحلة الثانية): صيغة UBL 2.1 XML، الختم التشفيري CSID، الاعتماد الفوري B2B والإبلاغ B2C.',
    updated: '2026-12-01',
    reviewedRegulator:
      'مراجع وفق المواصفات الفنية للمرحلة الثانية من الفوترة الإلكترونية (هيئة الزكاة والضريبة والجمارك - زاتكا)',
    author: {
      name: 'طارق الحربي',
      role: 'مهندس حلول رئيسي — الرياض',
      bio: 'يقود مشاريع تكامل أنظمة تخطيط الموارد المؤسسية (ERP) وأتمتة الفوترة والامتثال المالي للمنشآت في الرياض وجدة والدمام لدى Absolute Solutions.',
    },
    shortAnswer:
      'تُلزم المرحلة الثانية من الفوترة الإلكترونية (مرحلة الربط والتكامل) المنشآت الخاضعة لضريبة القيمة المضافة في السعودية بربط أنظمة الفوترة والموارد المؤسسية (ERP) ونقاط البيع مباشرةً بمنصة «فاتورة» عبر ملفات UBL 2.1 XML موقّعة بختم تشفيري (CSID). تتطلب الفواتير الضريبية (B2B) الاعتماد الفوري قبل إرسالها للعميل، بينما تُوقَّع الفواتير الضريبية المبسطة (B2C) محلياً وتُبلَّغ إلى الهيئة خلال 24 ساعة.',
    targetService: {
      label: 'استكشف نظام الفوترة وأتمتة الضرائب في السعودية',
      href: '/ar',
    },
    checklist: [
      'التحقق من موجة الربط الملزمة لمنشأتك عبر بوابة هيئة الزكاة والضريبة والجمارك، وتسجيل كل نظام ERP أو فرع نقطة بيع كوحدة إصدار فواتير إلكترونية (EGS) مستقلة.',
      'توليد زوج مفاتيح تشفير (ECDSA secp256k1) وطلب توقيع شهادة (CSR) لكل وحدة EGS، ثم اجتياز اختبارات الامتثال (Compliance CSID) قبل إصدار شهادة الإنتاج (Production CSID).',
      'إصدار الفواتير بصيغة UBL 2.1 XML شاملة الحقول الإلزامية في المملكة: المعرّف الفريد (UUID)، عدّاد الفواتير (ICV)، وتجزئة الفاتورة السابقة (PIH) مع دعم العربية والإنجليزية.',
      'فصل مسار الاعتماد الفوري (Clearance) للفواتير الضريبية B2B عن مسار الإبلاغ (Reporting) خلال 24 ساعة للفواتير المبسطة B2C مع رمز استجابة سريعة (QR) مطوّر من 9 حقول.',
      'تطبيق سجل تدقيق غير قابل للتعديل، وربط الإشعارات الدائنة والمدينة برقم الفاتورة الأصلية وسبب التعديل، وحفظ الفواتير لمدة 6 سنوات وفق متطلبات الضريبة ونظام حماية البيانات الشخصية (PDPL).',
      'بناء آليات إعادة إرسال تلقائية، ولوحة مراقبة لأخطاء وتحذيرات «فاتورة»، وتنبيهات استباقية لتجديد شهادات الختم التشفيري قبل انتهاء صلاحيتها.',
    ],
    sections: [
      {
        h: 'الفرق الجوهري بين المرحلة الأولى والمرحلة الثانية في أنظمة ERP',
        p: [
          'اقتصرت المرحلة الأولى (مرحلة الإصدار) على إصدار فواتير إلكترونية منظمة تحتوي على رمز QR أساسي ومنع الحذف أو التعديل غير المصرح به، وهو ما عالجته كثير من المنشآت عبر قوالب PDF أو إضافات محلية بسيطة.',
          'أما المرحلة الثانية (مرحلة الربط والتكامل) فتمثل تحولاً معمارياً كاملاً؛ إذ يجب على كل وحدة إصدار فواتير (EGS) الاتصال المباشر بواجهة «فاتورة» عبر بروتوكول HTTPS، وتوليد ملفات UBL 2.1 XML متوافقة مع القواعد الفنية (أو ملفات PDF/A-3 مدمج بها ملف XML)، والحفاظ على سلسلة تجزئة تشفيرية (Hash Chain) متسلسلة تمنع أي تلاعب بين الفواتير.',
        ],
        list: [
          'الفاتورة الضريبية (B2B): تُرسل إلى «فاتورة» للاعتماد الفوري (Clearance) قبل تسليمها للعميل، وتعيد الهيئة الفاتورة المعتمدة مدمجاً بها الختم التشفيري ورمز QR المعتمد.',
          'الفاتورة الضريبية المبسطة (B2C): تُوقَّع محلياً بواسطة شهادة الإنتاج وتُطبع فوراً للعميل مع رمز QR للمرحلة الثانية، ثم تُبلَّغ إلى الهيئة خلال مدة أقصاها 24 ساعة.',
          'الإشعارات الدائنة والمدينة (381 / 383): لا يُسمح بتعديل أو إلغاء الفاتورة بعد إصدارها، بل يُصدر إشعار دائن أو مدين مرتبط برقم الفاتورة الأصلية وسبب التعديل النظامي.',
        ],
      },
      {
        h: 'إجراءات التوثيق التشفيري: من طلب الشهادة CSR إلى شهادة الإنتاج',
        p: [
          'قبل اعتماد أو إبلاغ أول فاتورة حية، تمر كل وحدة فوترة أو خادم فرعي بعملية مصافحة تشفيرية منظمة مع منصة «فاتورة». الاعتماد على خطوات يدوية عشوائية في هذه المرحلة قد يؤدي إلى توقف الفوترة عند تبديل الخوادم أو افتتاح فروع جديدة.',
          'يعتمد التصميم المؤسسي الموثوق على أتمتة إنشاء ملفات CSR وفق المعرّفات المطلوبة من زاتكا، واجتياز سيناريوهات الاختبار الستة (الفواتير القياسية والمبسطة والإشعارات الدائنة والمدينة) عبر واجهة الامتثال، ثم حفظ شهادة الإنتاج ومفتاحها الخاص داخل خزينة أسرار مشفرة.',
        ],
        list: [
          'استخراج رمز التحقق لمرة واحدة (OTP) من بوابة «فاتورة» (في بيئة المحاكاة أولاً ثم الإنتاج) مرتبطاً بالرقم الضريبي للمنشأة.',
          'إرسال طلب CSR مع رمز OTP للحصول على شهادة الامتثال (CCSID) وتنفيذ اختبارات التحقق الفنية كاملة.',
          'ترقية شهادة الامتثال إلى شهادة الإنتاج (PCSID) وتفعيل مراقبة آلية لتجديدها قبل تاريخ الانتهاء.',
        ],
      },
      {
        h: 'معمارية الربط: تعديل نظام ERP مباشرة أم استخدام طبقة وسيطة (Middleware)؟',
        p: [
          'تميل بعض المنشآت ذات النظام الواحد إلى برمجة متطلبات XML مباشرة داخل نظام الـ ERP، لكن المؤسسات التي تدير عدة أنظمة مالية، أو أنظمة مستشفيات، أو فروع نقاط بيع متعددة تكتشف سريعاً أن طبقة التكامل الوسيطة المخصصة للضرائب والفوترة هي الخيار الأقل مخاطرة والأسهل صيانة.',
          'تقوم طبقة التكامل بعزل تحديثات مواصفات زاتكا، والتوحيد القياسي لملفات XML، وحساب التجزئة المتسلسلة (PIH)، وتوليد ملفات PDF/A-3 عن ترقيات نظام ERP الأساسي. وتوفر Absolute Solutions حلول أتمتة للفوترة والضرائب مصممة لدعم متطلبات المرحلة الثانية بالتكامل مع أنظمة Oracle وSAP وMicrosoft Dynamics وVisage ERP والأنظمة المخصصة.',
        ],
        list: [
          'تحويل مركزي للبيانات إلى صيغة UBL 2.1 XML وفحص استباقي ضد قواعد XSD وSchematron قبل الإرسال إلى «فاتورة».',
          'إدارة متزامنة لعدّاد الفواتير (ICV) والتجزئة السابقة (PIH) لمنع انقطاع السلسلة أثناء إصدار الفواتير المجمّعة عالية الكثافة.',
          'لوحة معالجة استثناءات مخصصة لفريق المالية لتصحيح الفواتير المرفوضة (مثل رقم ضريبي غير مكتمل أو فرق تقريب) وإعادة إرسالها بسلاسة.',
        ],
      },
      {
        h: 'أكثر أخطاء البيانات شيوعاً التي تؤخر الإطلاق الفعلي',
        p: [
          'معظم التأخيرات في مشاريع المرحلة الثانية لا تنتج عن الاتصال بالواجهة البرمجية، بل عن جودة البيانات الأساسية داخل أنظمة ERP القديمة، حيث تطبق «فاتورة» قواعد تحقق صارمة وفق معيار EN 16931 والقواعد السعودية الإضافية.',
          'يساعد تشغيل بيئة المحاكاة (Simulation) لمدة أسبوعين على عينات فواتير حقيقية في اكتشاف ومعالجة كافة الفجوات المحاسبية قبل موعد الإلزام الرسمي.',
        ],
        list: [
          'فروق التقريب في ضريبة القيمة المضافة بين مستوى السطر ومستوى الفاتورة الكلي بسبب طرق توزيع الخصومات.',
          'نقص بيانات العنوان الوطني السعودي للعملاء التجاريين (رقم المبنى، الرمز البريدي، الحي، المدينة) أو أخطاء في الرقم الضريبي المكون من 15 خانة.',
          'تحديد غير دقيق لرموز الفئات الضريبية (خاضع 15%، صفري، معفى، خارج النطاق) أو غياب رمز سبب الإعفاء في التصدير والخدمات المالية والطبية المعفاة.',
          'انكسار سلسلة التجزئة (PIH) نتيجة التشغيل المتوازي غير المنضبط أو التراجع عن معاملات قاعدة البيانات بعد زيادة العدّاد.',
        ],
      },
    ],
    faqs: [
      {
        q: 'كيف أعرف موجة الربط الإلزامية لمنشأتي في المرحلة الثانية؟',
        a: 'تعلن هيئة الزكاة والضريبة والجمارك عن كل موجة ربط بناءً على حجم الإيرادات السنوية الخاضعة لضريبة القيمة المضافة، وتُشعر المنشآت المستهدفة عبر بوابة «فاتورة» الرسمية قبل الموعد الإلزامي بستة أشهر على الأقل. يُنصح بالتحقق المباشر من إشعارات البوابة الرسمية للمنشأة.',
      },
      {
        q: 'ما الفرق العملي بين الاعتماد (Clearance) والإبلاغ (Reporting)؟',
        a: 'الاعتماد (Clearance) يُطبق على الفواتير الضريبية B2B حيث تُرسل الفاتورة إلى «فاتورة» للتحقق والختم الفوري قبل تسليمها للمشتري. أما الإبلاغ (Reporting) فيُطبق على الفواتير الضريبية المبسطة B2C حيث تُوقّع الفاتورة محلياً وتُسلّم للعميل فوراً ثم تُرفع للهيئة خلال 24 ساعة.',
      },
      {
        q: 'هل يمكن ربط نظام ERP قديم أو نظام فوترة مخصص دون استبداله بالكامل؟',
        a: 'نعم، يمكن نشر طبقة تكامل وسيطة تسحب بيانات الفواتير من نظامك الحالي، وتقوم بتحويلها إلى صيغة UBL 2.1 XML وتوقيعها وإدارة سلسلة التجزئة والتخاطب مع «فاتورة»، ثم إعادة الفاتورة المعتمدة ورمز QR إلى نظامك الأساسي دون تعطيل العمليات.',
      },
      {
        q: 'كم يستغرق تنفيذ مشروع الربط مع زاتكا المرحلة الثانية عادةً؟',
        a: 'تتراوح المدة المعتادة للمنشآت المتوسطة والكبيرة ذات النظام الواحد أو النظامين بين 6 و10 أسابيع تشمل تحليل الفجوات وتنظيف البيانات والتكامل واختبارات المحاكاة والإطلاق، بينما تحتاج المجموعات متعددة الأنشطة والفروع عادةً إلى 12–16 أسبوعاً.',
      },
    ],
    hasArabic: true,
    hasEnglish: true,
  },

  // ---------------------------------------------------------------------------
  // 2. NCA ECC Controls Checklist (Arabic — Checklist)
  // ---------------------------------------------------------------------------
  {
    slug: 'nca-ecc-controls-checklist-saudi-arabia',
    type: 'قائمة تدقيق',
    region: 'ar',
    title: 'قائمة تدقيق الضوابط الأساسية للأمن السيبراني (NCA ECC) في السعودية',
    metaTitle: 'قائمة تدقيق ضوابط الأمن السيبراني NCA ECC | AbSol',
    metaDescription:
      'دليل عملي لرفع جاهزية الجهات في السعودية وفق ضوابط NCA ECC-2:2024: الحوكمة، الدفاع السيبراني، SIEM/SOAR، اختبار الاختراق وتوطين البيانات.',
    updated: '2026-12-01',
    reviewedRegulator:
      'مراجع وفق الضوابط الأساسية للأمن السيبراني (NCA ECC-2:2024) الصادرة عن الهيئة الوطنية للأمن السيبراني',
    author: {
      name: 'فيصل القحطاني',
      role: 'مهندس أول للأمن السيبراني والحوكمة — الرياض',
      bio: 'يقدم الاستشارات وتصميم معماريات الأمن السيبراني ومراكز العمليات الأمنية (SOC) ومنصة رابتور آي للجهات الحكومية والقطاع الخاص في المملكة.',
    },
    shortAnswer:
      'تضع الضوابط الأساسية للأمن السيبراني (NCA ECC-2:2024) الصادرة عن الهيئة الوطنية للأمن السيبراني الحد الأدنى الإلزامي لحماية الأصول التقنية والبيانات للجهات الحكومية والبنى التحتية الحساسة والمنشآت المرتبطة بها في السعودية. يتطلب تحقيق التوافق العملي إثباتات موثّقة عبر أربعة مكونات رئيسية—حوكمة الأمن السيبراني، وتعزيزه، وصموده، والأمن السيبراني للأطراف الخارجية والحوسبة السحابية—مدعومة برصد مركزي (SIEM) واختبارات اختراق دورية وتوطين البيانات داخل المملكة.',
    targetService: {
      label: 'استكشف خدمات تقييم الامتثال لضوابط NCA ECC',
      href: '/cybersecurity/security-compliance-assessment',
    },
    checklist: [
      'إرساء حوكمة الأمن السيبراني: تأسيس إدارة مستقلة للأمن السيبراني عن تقنية المعلومات، واعتماد السياسات من الإدارة العليا، وتنفيذ تقييم مخاطر سنوي وفق المكون الأول.',
      'بناء سجل محدث للأصول التقنية يشمل الخوادم والأجهزة الطرفية والشبكات والتطبيقات والبيئات السحابية مع تحديد المالك وتصنيف حساسية البيانات.',
      'تطبيق ضوابط إدارة الهويات والصلاحيات (IAM): تفعيل المصادقة متعددة العوامل (MFA) لجميع الحسابات المميزة والوصول عن بُعد، ومبدأ أقل صلاحية، والمراجعة الربعية للحسابات.',
      'جمع وتحليل السجلات الأمنية مركزياً عبر منصة SIEM/SOAR مع الاحتفاظ بالسجلات المحمية من التلاعب لمدة لا تقل عن 12 شهراً وخطط استجابة موثّقة للحوادث.',
      'إجراء فحص دوري للثغرات الأمنية واختبارات اختراق مستقلة (VAPT) للأنظمة المكشوفة للإنترنت والتطبيقات الحرجة مع متابعة إغلاق الثغرات وفق أطر زمنية محددة.',
      'التحقق من استضافة البيانات داخل المملكة، وتشفير البيانات أثناء النقل والتخزين، وتضمين بنود الأمن السيبراني في عقود الموردين والخدمات السحابية.',
    ],
    sections: [
      {
        h: 'نظرة شاملة على المكونات الأربعة لضوابط NCA ECC-2:2024',
        p: [
          'جاء التحديث الأخير لضوابط ECC-2:2024 ليركز المتطلبات الأساسية في أربعة مكونات واضحة ومتكاملة (مع إفراد أنظمة التحكم الصناعي بضوابط OTCC المستقلة)، بحيث تلتزم الجهات بتوفير السياسات المعتمدة والأدلة التشغيلية الفنية معاً لكل ضابط منطبق.',
          'لا يكتفي المدققون بوجود سياسات ورقية؛ بل يتحققون من الأدلة الفعلية مثل تذاكر إغلاق الثغرات، وتقارير السجلات الأمنية، ومحاضر لجان المخاطر، ونتائج تجارب استعادة النسخ الاحتياطي.',
        ],
        list: [
          'المكون الأول — حوكمة الأمن السيبراني: الاستراتيجية، السياسات والإجراءات، الأدوار والمسؤوليات، إدارة المخاطر، أمن المشاريع التقنية، التدقيق المستقل، والتوعية السيبرانية.',
          'المكون الثاني — تعزيز الأمن السيبراني: إدارة الأصول، الهويات والصلاحيات، حماية الأنظمة والأجهزة والشبكات والبريد الإلكتروني، التشفير، النسخ الاحتياطي، إدارة الثغرات، اختبار الاختراق، ورصد السجلات.',
          'المكون الثالث — صمود الأمن السيبراني: مواءمة استمرارية الأعمال مع الاستجابة للحوادث السيبرانية واختبار خطط التعافي من الكوارث بشكل دوري.',
          'المكون الرابع — الأطراف الخارجية والحوسبة السحابية: تقييم مخاطر الموردين، البنود التعاقدية الأمنية، وضوابط استضافة البيانات والخدمات السحابية داخل المملكة.',
        ],
      },
      {
        h: 'إغلاق أكبر الفجوات التقنية: الرصد الأمني SIEM واختبار الاختراق VAPT',
        p: [
          'تُظهر تقييمات الجاهزية في السوق السعودي أن أغلب ملاحظات عدم التطابق تتركز في ثلاثة محاور تقنية: تشتت السجلات الأمنية دون ربط مركزي، وعدم انتظام معالجة الثغرات المكتشفة، وضعف الرقابة على الحسابات ذات الصلاحيات العالية.',
          'يساعد تبني منصة متكاملة مثل «رابتور آي» (Raptor Eye) فرق الأمن السيبراني على توحيد جمع السجلات وتحليلها (SIEM)، وأتمتة الاستجابة الأولية للحوادث (SOAR)، ومتابعة الثغرات الأمنية، مما يسهّل تقديم أدلة امتثال منظمة ومرتبطة مباشرة بضوابط NCA ECC.',
        ],
        list: [
          'تغطية شاملة للسجلات: ربط خوادم الدليل النشط (Active Directory)، وجدران الحماية، وWAF، وقواعد البيانات، وVPN، وتطبيقات الأعمال الحرجة في مستودع واحد محمي.',
          'دورية اختبار الاختراق: الجمع بين الفحص الآلي الشهري للثغرات واختبارات الاختراق اليدوية المستقلة نصف السنوية أو عند كل إطلاق تقني جوهري.',
          'حوكمة التحديثات الأمنية: إغلاق الثغرات الحرجة خلال 7 إلى 14 يوماً مع توثيق الضوابط التعويضية عند تعذر التحديث الفوري.',
        ],
      },
      {
        h: 'توطين البيانات والضوابط السحابية (CCC) والتقاطع مع نظام PDPL',
        p: [
          'عند استضافة الأنظمة في السحابة، ينبغي مواءمة ضوابط ECC مع ضوابط الأمن السيبراني للحوسبة السحابية (CCC) وكذلك متطلبات نظام حماية البيانات الشخصية السعودي (PDPL). ويؤدي تخزين البيانات الحساسة أو نسخها الاحتياطية خارج المملكة دون مسوغ نظامي إلى مخاطر امتثال مباشرة.',
          'احرص على توثيق مسارات تدفق البيانات والنسخ الاحتياطية وصلاحيات فرق الدعم الفني لضمان عدم خروج بيانات الإنتاج الحقيقية إلى بيئات اختبار غير مصرح بها.',
        ],
      },
      {
        h: 'خطة عملية من 90 يوماً لرفع جاهزية الامتثال قبل التدقيق',
        p: [
          'محاولة معالجة جميع الضوابط دفعة واحدة تؤدي غالباً إلى استنزاف فرق تقنية المعلومات. يتيح البرنامج المرحلي خلال 90 يوماً تحقيق مكاسب سريعة في الحوكمة بالتوازي مع ترسيخ الضوابط الدفاعية التقنية.',
          'بصفتها جهة معتمدة وفق معيارَي ISO/IEC 27001:2022 وISO 9001:2015، تدعم Absolute Solutions المنشآت في المملكة عبر تقييم الفجوات، ونشر منصة رابتور آي، وتنفيذ اختبارات الاختراق (VAPT)، وتجهيز ملفات الأدلة للتدقيق الخارجي.',
        ],
        list: [
          'الأيام 1–30 (التقييم والحوكمة): تنفيذ تقييم فجوات لكل ضابط، وحصر الأصول، واعتماد السياسات، وإغلاق ثغرات الهويات السريعة (MFA والحسابات الخاملة).',
          'الأيام 31–60 (الدفاع والرصد): ربط مصادر السجلات الحرجة بمنصة SIEM، وتقسيم الشبكات، وتقوية الخوادم، وتنفيذ اختبار اختراق أساسي.',
          'الأيام 61–90 (الصمود وملف الأدلة): اختبار استعادة النسخ الاحتياطية، وتنفيذ تمرين محاكاة لحادث سيبراني، ومراجعة عقود الموردين، وتجميع مصفوفة الأدلة.',
        ],
      },
    ],
    faqs: [
      {
        q: 'من هي الجهات الملزمة بالضوابط الأساسية للأمن السيبراني (NCA ECC)؟',
        a: 'تُطبق ضوابط NCA ECC بشكل إلزامي على الجهات الحكومية، والمؤسسات والهيئات العامة، والشركات المملوكة للدولة، وجهات القطاع الخاص التي تمتلك أو تشغل بنى تحتية وطنية حساسة، كما تعتمدها كثير من شركات القطاع الخاص لتعزيز أمانها والتأهل للمنافسات الحكومية.',
      },
      {
        q: 'هل يكفي تركيب نظام SIEM لتحقيق الامتثال الكامل مع NCA ECC؟',
        a: 'لا، فالأنظمة التقنية مثل رابتور آي تسرّع الامتثال بشكل كبير في مجالات الرصد واكتشاف التهديدات وإدارة الثغرات والاستجابة للحوادث، لكن التوافق الكامل يتطلب أيضاً حوكمة معتمدة، وإدارة مخاطر، وضوابط هويات وصلاحيات، وتوعية للموظفين، وتدقيقاً مستقلاً.',
      },
      {
        q: 'ما المدة المطلوبة للاحتفاظ بالسجلات الأمنية وفق ضوابط NCA ECC؟',
        a: 'تتطلب الضوابط الاحتفاظ بسجلات الأحداث الأمنية لمدة لا تقل عن 12 شهراً (أو أكثر حسب متطلبات القطاع المنظم)، مع ضمان سلامتها من التعديل ومزامنة التوقيت الزمني (NTP) لجميع الأنظمة.',
      },
      {
        q: 'كيف تتكامل ضوابط NCA ECC مع إطار البنك المركزي السعودي (SAMA CSF)؟',
        a: 'تمثل NCA ECC خط الأساس الوطني للأمن السيبراني في المملكة، بينما تلتزم المؤسسات المالية الخاضعة لإشراف البنك المركزي السعودي بإطار SAMA CSF الذي يتقاطع في جوهره مع ECC ويضيف ضوابط متخصصة للقطاع المالي والمصرفي.',
      },
    ],
    hasArabic: true,
    hasEnglish: true,
  },

  // ---------------------------------------------------------------------------
  // 3. How to Choose an Inventory Management System in Saudi Arabia (Arabic — Buyer Guide)
  // ---------------------------------------------------------------------------
  {
    slug: 'how-to-choose-inventory-management-system-saudi-arabia',
    type: 'دليل المشتري',
    region: 'ar',
    title: 'كيف تختار نظام إدارة المخزون المناسب لشركتك في السعودية؟',
    metaTitle: 'كيف تختار نظام إدارة المخزون في السعودية | Absolute Solutions',
    metaDescription:
      'دليل عملي لاختيار نظام إدارة المخزون في السعودية: واجهة عربية RTL أصلية، تعدد المستودعات، الباركود وRFID، والتكامل مع زاتكا وERP.',
    updated: '2026-12-01',
    reviewedRegulator: null,
    author: {
      name: 'طارق الحربي',
      role: 'مهندس حلول رئيسي — الرياض',
      bio: 'يساعد شركات التوزيع والمستشفيات ومجموعات التجزئة في السعودية على تصميم وتطبيق أنظمة إدارة المخزون وسلاسل الإمداد ثنائية اللغة.',
    },
    shortAnswer:
      'لاختيار نظام إدارة مخزون ناجح في السعودية، ركّز على خمسة معايير حاسمة: واجهة عربية أصلية (RTL) وإنجليزية سلسة لمشغلي المستودعات والإدارة المالية، ورؤية فورية للمخزون عبر الفروع المتعددة (الرياض وجدة والدمام)، ودعم مسح الباركود أو RFID مع تتبع الدفعات وتواريخ الصلاحية، وتكامل مرن عبر API مع أنظمة المحاسبة والفوترة الإلكترونية (زاتكا)، وخيارات استضافة محلية داخل المملكة.',
    targetService: {
      label: 'استكشف نظام إدارة المخزون والمستودعات في السعودية',
      href: '/ar',
    },
    checklist: [
      'التأكد من دعم كامل وأصلي للغتين العربية (RTL) والإنجليزية عبر لوحات التحكم وأجهزة الباركود المحمولة وسندات الاستلام والتسليم المطبوعة.',
      'التحقق من إدارة تعدد المستودعات والتحويلات بين الفروع مع تتبع البضاعة في الطريق، وسلاسل الاعتماد، ونقاط إعادة الطلب الآلية.',
      'فحص ميزات تتبع أرقام التشغيلات (Batch/Lot) والأرقام التسلسلية وتواريخ الانتهاء (FEFO) خصوصاً لقطاعات الأدوية والأغذية والإلكترونيات وقطع الغيار.',
      'التأكد من جاهزية التكامل عبر REST API مع نظام المحاسبة (ERP) والمشتريات ومنصة الفوترة الإلكترونية لمنع الإدخال المزدوج للبيانات.',
      'اختبار العمل بأجهزة الباركود المحمولة مع دعم العمل دون انقطاع أثناء الجرد الدوري واستلام الشحنات وتجهيز الطلبات داخل المستودعات الكبيرة.',
      'مقارنة التكلفة الإجمالية للملكية (TCO) لثلاث سنوات شاملة التراخيص، والتخصيص، وأجهزة الباركود، وتدريب الموظفين بالعربية، والدعم الفني المحلي في المملكة.',
    ],
    sections: [
      {
        h: 'لماذا تواجه الأنظمة العالمية الجاهزة تحديات في المستودعات السعودية؟',
        p: [
          'تبدأ العديد من شركات التوزيع والمقاولات والتجزئة في المملكة باستخدام أنظمة سحابية أجنبية جاهزة، لكنها تواجه خلال أشهر قليلة عوائق تشغيلية ملموسة؛ فأمناء المستودعات والسائقون يحتاجون واجهات عربية دقيقة وسهلة بينما تعتمد الإدارة المالية تقارير ثنائية اللغة ومطابقات دقيقة لضريبة القيمة المضافة (15%) والتاريخين الهجري والميلادي.',
          'إضافةً إلى ذلك، تشترط الجهات المرتبطة بالقطاع الحكومي أو الصحي أو الصناعي غالباً استضافة البيانات داخل المملكة أو التشغيل على خوادم داخلية (On-Premises)، وهو ما لا توفره كثير من منصات الـ SaaS متعددة المستأجرين في الخارج.',
        ],
        list: [
          'كتالوج أصناف ثنائي اللغة مع طباعة سندات الاستلام (GRN) وأذون الصرف وإشعارات التسليم بالعربية والإنجليزية دون تشوه في التنسيق.',
          'دعم تعدد وحدات القياس (طبليّة، كرتون، عبوة، قطعة) وطرق التكلفة (المتوسط المرجح أو الوارد أولاً صادر أولاً) وفق المعايير المحاسبية المعتمدة.',
          'مرونة الاستضافة: خوادم داخلية في المنشأة، أو سحابة خاصة داخل السعودية، أو بنية هجينة للفروع المتعددة.',
        ],
      },
      {
        h: 'الوظائف الجوهرية التي يجب اختبارها في العرض التوضيحي للنظام',
        p: [
          'لا تعتمد على العروض التقديمية النظرية فقط؛ اطلب عرضاً عملياً مبنياً على 10 أصناف حقيقية من نشاطك، يتضمن استلاماً جزئياً لأمر شراء، ومرتجعاً تالفاً، وتحويل مخزون بين فرعي الرياض وجدة.',
          'تمنح الأنظمة المصممة لبيئات الإنتاج دقة جرد تتجاوز 98% وتقلص ساعات المطابقة اليدوية بين المشتريات والمستودعات والمحاسبة.',
        ],
        list: [
          'الاستلام وفحص الجودة: المطابقة الثلاثية مع أوامر الشراء، ومناطق الحجر للمواد قيد الفحص، والطباعة التلقائية لملصقات الباركود.',
          'التتبع الشامل: تتبع الضمان عبر الرقم التسلسلي، وتقارير سحب الدفعات (Recall)، وتنبيهات استباقية قبل انتهاء الصلاحية بـ 30/60/90 يوماً.',
          'إعادة التزويد الذكية: حدود دنيا وعليا ديناميكية، وتنبيهات تراعي مدة التوريد، وتحليلات الأصناف بطيئة الحركة والراكدة.',
          'الجرد الدوري (Cycle Counting): جرد أعمى عبر الأجهزة المحمولة مع مسار اعتماد للفروقات دون الحاجة لإيقاف عمليات المستودع.',
        ],
      },
      {
        h: 'التكامل مع المشتريات والمحاسبة والفوترة الإلكترونية (زاتكا)',
        p: [
          'لا يعمل نظام المخزون بمعزل عن بقية المنشأة؛ فكل سند استلام يولّد التزاماً في حسابات الموردين، وكل صرف مخزني يُحمّل على مركز تكلفة أو مشروع، وكل عملية شحن للعميل ترتبط بإصدار فاتورة ضريبية متوافقة مع المرحلة الثانية من زاتكا.',
          'قبل التوقيع، تحقق من توفر واجهات برمجية موثقة (REST APIs) أو تكامل أصيل مع أتمتة المشتريات والأرشفة الإلكترونية والفوترة، لضمان ترحيل القيود والكميات آلياً دون تدخل يدوي متكرر.',
        ],
      },
      {
        h: 'حساب التكلفة الإجمالية للملكية وأهمية الدعم المحلي',
        p: [
          'قد يبدو الاشتراك الشهري لكل مستخدم منخفضاً في السنة الأولى، لكنه يتضاعف بسرعة عند إضافة مشرفي الفروع وأمناء المستودعات وتكاليف تخصيص التقارير العربية والربط مع نظام الـ ERP. احسب التكلفة الإجمالية لثلاث سنوات كاملة شاملة الأجهزة والتدريب والدعم.',
          'اختيار شريك تقني يمتلك مقراً رئيسياً وفريق عمل في الرياض يضمن دراسة ميدانية دقيقة للمستودعات، وتدريباً فعالاً للمستخدمين باللغتين العربية والإنجليزية، واستجابة سريعة خلال مواسم الذروة والجرد السنوي.',
        ],
      },
    ],
    faqs: [
      {
        q: 'كم يستغرق تطبيق نظام إدارة المخزون في منشأة سعودية؟',
        a: 'يستغرق إطلاق النظام لمستودع واحد بمسارات باركود قياسية عادةً من 4 إلى 6 أسابيع، بينما تتطلب المشاريع متعددة الفروع المرتبطة بأنظمة ERP وتنظيف بيانات الأصناف التاريخية من 8 إلى 14 أسبوعاً.',
      },
      {
        q: 'هل يجب أن يتصل نظام المخزون مباشرة بمنصة فاتورة (زاتكا)؟',
        a: 'تُطبّق متطلبات زاتكا المرحلة الثانية على الفواتير الضريبية والإشعارات الدائنة والمدينة وليس على التحويلات المخزنية الداخلية، لكن يجب أن يتكامل نظام المخزون بسلاسة مع نظام الفوترة أو الـ ERP لتطابق الكميات المشحونة والمرتجعات مع الفواتير المعتمدة بنسبة 100%.',
      },
      {
        q: 'أيهما أفضل لشركتنا في السعودية: الاستضافة السحابية أم الخوادم الداخلية؟',
        a: 'تناسب الاستضافة السحابية داخل المملكة شركات التوزيع والتجزئة متعددة الفروع لسرعة التوسع، بينما تفضّل الجهات الحكومية والمستشفيات والمؤسسات الصناعية الكبرى الخوادم الداخلية أو السحابة الخاصة لتحقيق أقصى تحكم أمني وتوطين كامل للبيانات.',
      },
      {
        q: 'ما أفضل أجهزة الباركود المناسبة لبيئة المستودعات في المملكة؟',
        a: 'تعمل أجهزة المسح المحمولة الصناعية بنظام أندرويد (مثل Zebra أو Honeywell) مع طابعات الملصقات الحرارية بكفاءة عالية في بيئات المستودعات الحارة، شريطة أن يدعم البرنامج معايير الباركود القياسية (1D/2D وQR وGS1-128) وRFID دون احتكار لنوع جهاز واحد.',
      },
    ],
    hasArabic: true,
    hasEnglish: true,
  },
];

// Redesign (Dec 2026): only guides that match the cybersecurity / AI / software focus stay live.
// Retired guides (ZATCA, inventory, FBR) are 301-redirected to /guides in redirects.mjs.
const LIVE_GUIDE_SLUGS = new Set([
  'nca-ecc-controls-checklist-saudi-arabia',
  'ibm-maximo-to-mas-migration-guide',
  'offshore-qa-testing-cost-and-team-models',
]);

export const EN_GUIDES = ALL_EN_GUIDES.filter((g) => LIVE_GUIDE_SLUGS.has(g.slug));
export const AR_GUIDES = ALL_AR_GUIDES.filter((g) => LIVE_GUIDE_SLUGS.has(g.slug));

export function getEnGuide(slug) {
  return EN_GUIDES.find((g) => g.slug === slug) || null;
}

export function getArGuide(slug) {
  return AR_GUIDES.find((g) => g.slug === slug) || null;
}
