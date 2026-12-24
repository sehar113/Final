// Homepage content (final structure, Dec 2026).

export const HOME_HERO = {
  eyebrow: 'Cybersecurity company in Riyadh · since 2003',
  titleStart: 'Cybersecurity,',
  titleAccent: 'VAPT',
  titleEnd: '& 24/7 SOC',
  intro:
    'We find the vulnerabilities attackers would use, help you fix them, certify the result and watch your systems around the clock, NCA ECC aligned and ISO 27001 certified, for enterprises across Saudi Arabia and beyond.',
  primaryCta: 'Request a Consultation',
};

export const HOME_SERVICES = {
  title: 'Two services that close the gaps',
  sub: 'We find the weaknesses in your systems, then watch over them around the clock. Each service has its own complete page.',
  cards: [
    {
      title: 'VAPT',
      desc: 'Vulnerability assessment and penetration testing that shows exactly where attackers could get in, ranked by risk, with clear fixes and retesting.',
      points: ['Web, mobile & API testing', 'Network & cloud testing', 'Microsoft 365 assessment', 'Reports regulators accept'],
      href: '/vapt',
      cta: 'Explore VAPT services',
    },
    {
      title: 'Managed SOC',
      desc: 'A 24/7 Security Operations Center that monitors your systems, confirms real threats and responds before they become breaches.',
      points: ['24/7 monitoring', 'SIEM & XDR', 'Threat detection & response', 'Incident management'],
      href: '/soc-management',
      cta: 'Explore managed SOC services',
    },
  ],
};

export const HOME_COMPLIANCE = {
  eyebrow: 'Compliance',
  heading: 'Testing and monitoring that regulators accept',
  sub: 'Our VAPT reports and SOC records give you the evidence these frameworks require.',
  frameworks: [
    { name: 'NCA ECC', desc: 'Saudi Essential Cybersecurity Controls' },
    { name: 'SAMA CSF', desc: 'Cyber Security Framework for financial institutions' },
    { name: 'SBP', desc: 'State Bank of Pakistan requirements' },
    { name: 'SECP', desc: 'Securities & Exchange Commission of Pakistan' },
    { name: 'ISO/IEC 27001', desc: 'Information security management' },
    { name: 'PCI DSS', desc: 'Payment card data security' },
  ],
};

export const HOME_FAQS = [
  {
    q: 'What does Absolute Solutions do?',
    a: 'Absolute Solutions is a cybersecurity company headquartered in Riyadh, Saudi Arabia, since 2003. We provide VAPT (vulnerability assessment and penetration testing) and SOC Management, and we build our own Raptor Eye cybersecurity platform.',
  },
  {
    q: 'Do you provide VAPT services in Saudi Arabia?',
    a: 'Yes. We provide vulnerability assessment and penetration testing for web applications, mobile apps, networks, APIs and cloud environments, with executive and technical reports and a VAPT certificate after re-testing.',
  },
  {
    q: 'How long does a VAPT take and what do we receive?',
    a: 'Most single web applications or small networks take 1 to 2 weeks from kick-off to report. You receive an executive summary for management, a technical fix report for developers and, after re-testing, a VAPT certificate.',
  },
  {
    q: 'Do you offer 24/7 security monitoring?',
    a: 'Yes. Our managed SOC monitors your servers, cloud, endpoints and network around the clock, with SIEM, SOAR, threat hunting and incident response delivered on our Raptor Eye platform or your existing SIEM.',
  },
  {
    q: 'Can you help us comply with NCA ECC and SAMA requirements?',
    a: 'Yes. Our VAPT reports and SOC monitoring records provide the testing and monitoring evidence that NCA ECC, SAMA CSF, PDPL, ISO 27001 and PCI DSS auditors expect.',
  },
  {
    q: 'Are you ISO certified?',
    a: 'Yes. Absolute Solutions is certified to ISO/IEC 27001:2022 for information security and ISO 9001:2015 for quality management.',
  },
  {
    q: 'Which countries do you serve?',
    a: 'Our headquarters is in Riyadh with an engineering center in Lahore, Pakistan, and contact offices in the United States and Australia. Many services, including VAPT and SOC monitoring, are delivered remotely worldwide.',
  },
];
