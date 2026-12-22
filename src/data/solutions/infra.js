// Hardware Products and Network & Infrastructure pages.
// Content is based on the current pages at ab-sol.net — keep vendor partnerships in line with current agreements.

export const INFRA = [
  /* ------------------------------------------------------------------ */
  {
    slug: 'servers',
    category: 'Hardware Products',
    navLabel: 'Servers',
    schemaType: 'Product',
    eyebrow: 'Hardware products suite',
    title: 'Enterprise Servers in Saudi Arabia',
    highlight: 'Servers',
    intro:
      'Rack, tower and blade servers from major manufacturers — sized, configured and deployed by our specialists for your exact workload, with full manufacturer warranty and local support.',
    metaTitle: 'Enterprise Servers in Saudi Arabia | Absolute Solutions',
    metaDescription:
      'Enterprise rack, tower, blade and GPU servers in Saudi Arabia from HPE, Dell, IBM and Lenovo — sizing, installation, virtualisation and on-site support.',
    keywords:
      'enterprise servers Saudi Arabia, rack servers Riyadh, HPE servers KSA, Dell servers Saudi Arabia, Lenovo ThinkSystem, blade servers, GPU servers, server installation Riyadh',
    badges: ['Lenovo ThinkSystem', 'HPE · Dell · IBM · Lenovo', 'VMware / Hyper-V ready', 'Redundant power', 'Manufacturer warranty'],
    stats: [
      { value: '6', label: 'Server categories' },
      { value: '4 hr', label: 'On-site hardware support option' },
      { value: '24/7', label: 'Hardware support' },
      { value: '3–5 yr', label: 'TCO modelling horizon' },
    ],
    overview: {
      heading: 'The right server for every workload',
      paragraphs: [
        'We supply, configure and deploy servers for organisations of every size — from a single server for an SME to multi-node data centre builds. Every server is genuine hardware with full manufacturer warranty and local support.',
        'Our hardware specialists design around your performance needs, virtualisation strategy and budget, for on-premises, private cloud or hybrid architectures connected to the public cloud. We are an authorised partner of EMC and Lenovo and an authorised distributor of Paragon, serving the Middle East and South Asia.',
      ],
      glance: [
        'Rack, tower, blade, GPU and mission-critical configurations',
        'Workload analysis and sizing with manufacturer tools',
        'Installation, firmware updates, RAID and OS hardening',
        'VMware vSphere, Hyper-V and HCI private cloud builds',
        'NBD and 4-hour on-site support contracts',
      ],
    },
    featuresHeading: 'Server types we supply',
    features: [
      { title: 'Rack Servers', desc: 'Space-efficient rack-mount servers for data centres and server rooms.', tags: ['1U / 2U / 4U', 'High-density compute', 'Hot-swap components', 'iLO / iDRAC'] },
      { title: 'Tower Servers', desc: 'Standalone servers for offices and remote locations.', tags: ['Compact footprint', 'Low-noise operation', 'Easy expansion', 'SME & branch offices'] },
      { title: 'Blade Servers', desc: 'High-density systems for maximum compute in minimal space.', tags: ['Shared power & cooling', 'Centralised management', 'Rapid provisioning', 'Chassis-based'] },
      { title: 'High-Performance Computing', desc: 'GPU-accelerated and high-core-count servers for demanding workloads.', tags: ['NVIDIA GPU acceleration', 'AI / ML workloads', 'Scientific computing', 'In-memory databases'] },
      { title: 'Virtualisation Platforms', desc: 'Servers pre-configured and validated for VMware, Hyper-V and KVM.', tags: ['VMware vSphere ready', 'Hyper-V validated', 'High vCPU density', 'NVMe / SSD tiers'] },
      { title: 'Mission-Critical Servers', desc: 'Fault-tolerant configurations for zero-downtime applications.', tags: ['Redundant power', 'RAID controllers', 'Dual-path networking', 'Full hot-swap'] },
    ],
    flow: {
      heading: 'From requirement to running server',
      steps: [
        { title: 'Requirement scoping', desc: 'Workloads, growth and constraints.' },
        { title: 'Hardware specification', desc: 'Sized with manufacturer tools.' },
        { title: 'Procurement', desc: 'Genuine hardware, full warranty.' },
        { title: 'Configuration & setup', desc: 'Firmware, RAID, OS and hardening.' },
        { title: 'On-site deployment', desc: 'Racked, integrated and handed over.' },
      ],
    },
    details: {
      heading: 'Capabilities & services',
      groups: [
        { title: 'Pre-sales & configuration', items: ['Workload analysis: compute, memory, storage and network profiling', 'Server sizing with manufacturer tools (HPE QuickSpecs, Dell Configurator)', 'Total cost of ownership modelling over 3–5 years', 'Compatibility validation with existing switches, storage and hypervisors', 'Proof-of-concept lab testing before full deployment'] },
        { title: 'Deployment & integration', items: ['Rack-and-stack physical installation', 'BIOS, firmware and driver updates to recommended versions', 'RAID configuration, OS installation and baseline hardening', 'iLO / iDRAC remote management setup', 'Monitoring integration: Nagios, Zabbix, PRTG, SolarWinds'] },
        { title: 'Support & maintenance', items: ['Next-business-day and 4-hour on-site support contracts', 'Proactive monitoring of health, temperature and fans', 'Firmware lifecycle management', 'Failure diagnosis and warranty claim management', 'End-of-life planning and refresh roadmap'] },
        { title: 'Virtualisation & cloud ready', items: ['VMware vSphere and vSAN on validated hardware', 'Microsoft Hyper-V and Azure Stack HCI builds', 'Private cloud with HPE SimpliVity or Dell VxRail', 'Hybrid connectivity to AWS and Azure', 'Backup and DR with Veeam, Commvault and Veritas'] },
      ],
    },
    benefits: [
      { title: 'Authorised partners', desc: 'Genuine hardware with full manufacturer warranty and support.' },
      { title: 'Expert sizing', desc: 'Specifications matched to your workload — no over-provisioning.' },
      { title: 'Fast deployment', desc: 'Pre-racked, pre-configured systems ready to power on.' },
      { title: 'Full lifecycle support', desc: 'From pre-sales advice to decommissioning.' },
    ],
    industries: ['Enterprises', 'Banks', 'Healthcare', 'Government', 'SMEs & branch offices', 'Data centres'],
    integrations: ['HPE', 'Dell Technologies', 'IBM', 'Lenovo', 'VMware', 'Hyper-V', 'KVM', 'Veeam', 'Commvault', 'Nagios', 'Zabbix'],
    faqs: [
      { q: 'Which server brands do you supply?', a: 'Rack, tower and blade servers from HPE, Dell Technologies, IBM and Lenovo, including Lenovo ThinkSystem. We are an authorised EMC and Lenovo partner and an authorised Paragon distributor.' },
      { q: 'Can you help us choose the right server?', a: 'Yes. We profile your compute, memory, storage and network needs, size the server with manufacturer tools, model total cost of ownership over 3–5 years and can test in a proof-of-concept lab first.' },
      { q: 'Do you install and configure the servers?', a: 'Yes — physical installation, firmware and driver updates, RAID, operating system, baseline hardening, remote management and monitoring integration.' },
      { q: 'What support options are available?', a: 'Next-business-day and 4-hour on-site hardware support contracts, proactive health monitoring, firmware lifecycle management and warranty claim handling.' },
      { q: 'Can you build a private cloud?', a: 'Yes. We design VMware vSphere/vSAN, Hyper-V and Azure Stack HCI, HPE SimpliVity and Dell VxRail environments, with hybrid connectivity to AWS and Azure.' },
    ],
    related: ['storages', 'network', 'raptor-eye'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'storages',
    category: 'Hardware Products',
    navLabel: 'Storages',
    schemaType: 'Product',
    eyebrow: 'Hardware products suite',
    title: 'Enterprise NAS & Storage — Lenovo EMC PX12-450R',
    highlight: 'Storage',
    intro:
      'Network attached and enterprise storage from Lenovo EMC, including the PX12-450R NAS with up to 48 TB, RAID protection, iSCSI and certified virtualisation support.',
    metaTitle: 'Enterprise NAS & Storage Solutions | Absolute Solutions',
    metaDescription:
      'Lenovo EMC PX12-450R NAS in Saudi Arabia: up to 48 TB in 2U, RAID 0/1/5/6/10, iSCSI, SSD caching, snapshots, S3 cloud backup, VMware certified.',
    keywords:
      'NAS storage Saudi Arabia, Lenovo EMC PX12-450R, enterprise storage Riyadh, network attached storage, iSCSI storage, RAID storage server, backup storage KSA',
    badges: ['Up to 48 TB', 'RAID 0/1/5/6/10', 'VMware certified', 'iSCSI target', 'Amazon S3 backup'],
    stats: [
      { value: '48 TB', label: 'Maximum capacity' },
      { value: '12', label: 'Hot-swap drive bays' },
      { value: '2U', label: 'Rack form factor' },
      { value: '3 yr', label: 'Manufacturer warranty' },
    ],
    overview: {
      heading: 'High-capacity storage with enterprise data protection',
      paragraphs: [
        'We supply Lenovo EMC network storage to organisations across Saudi Arabia. Our flagship offering is the Lenovo EMC PX12-450R — a high-capacity NAS with up to 48 TB, enterprise-class data protection and embedded cloud technology.',
        'As an authorised Lenovo EMC partner we supply, configure and deploy every unit with full manufacturer warranty and local support. The PX12-450R is certified for VMware vSphere, XenServer and Windows Server environments.',
      ],
      glance: [
        '12 hot-swap bays, up to 48 TB in a 2U rack unit',
        'Intel Xeon quad-core processor and 8 GB DDR3 RAM',
        'Four gigabit Ethernet ports, optional 10GbE',
        'Snapshots, replication and deduplicating backup',
        'Built-in McAfee anti-virus and Amazon S3 cloud backup',
      ],
    },
    featuresHeading: 'Product capabilities',
    features: [
      { title: 'Lenovo EMC PX12-450R NAS', desc: 'A high-capacity 12-bay NAS with enterprise data protection.', tags: ['Up to 48 TB', '12 hot-swap bays', '2U form factor', 'Intel Xeon'] },
      { title: 'RAID Data Protection', desc: 'Multiple RAID levels, hot-swap drives and automatic rebuild.', tags: ['RAID 0/1/5/6/10', 'Hot spare', 'Automatic rebuild', 'Hot-swap drives'] },
      { title: 'Network Connectivity', desc: 'Quad gigabit Ethernet, with optional 10GbE for high bandwidth.', tags: ['4× GbE ports', '10GbE optional', 'iSCSI', 'NFS / CIFS'] },
      { title: 'Embedded Cloud Technology', desc: 'Cloud connectors and deduplicating backup built in.', tags: ['EMC Atmos', 'EMC Avamar', 'Amazon S3', 'Personal Cloud'] },
      { title: 'Virtualisation Certified', desc: 'Certified for the leading hypervisors.', tags: ['VMware vSphere', 'XenServer', 'Hyper-V', 'VM storage'] },
      { title: 'Performance Features', desc: 'SSD caching, block access and snapshots for speed and safety.', tags: ['SSD cache pools', 'iSCSI target', 'Snapshots', 'IVX virtualisation'] },
    ],
    flow: {
      heading: 'How we deliver your storage',
      steps: [
        { title: 'Storage assessment', desc: 'Capacity, performance and backup needs.' },
        { title: 'PX12-450R supply', desc: 'Genuine hardware with warranty.' },
        { title: 'RAID configuration', desc: 'The right protection level for your data.' },
        { title: 'Network integration', desc: 'Shares, iSCSI LUNs and Active Directory.' },
        { title: 'Cloud backup setup', desc: 'Off-site protection to the cloud.' },
      ],
    },
    details: {
      heading: 'Specifications in depth',
      groups: [
        { title: 'Hardware', items: ['2U rack-mountable form factor', 'Up to 48 TB (12 × 3.5" 4 TB SATA drives; drives sold separately)', 'Intel Xeon E3-1265Lv2 quad-core 2.5 GHz processor', '8 GB DDR3 RAM', 'Four 10/100/1000 Ethernet ports; optional 2× 10GbE', 'Dual hot-swappable power supplies (1+1 redundancy)'] },
        { title: 'Data protection', items: ['RAID 0, 1, 10, 5, 6, hot spare and JBOD with automatic rebuild', 'Point-in-time snapshots with restore', 'Replication to another Lenovo NAS, USB or network target', 'Simple backup with Acronis PC Backup', 'Deduplicating backup with EMC Avamar', 'Built-in McAfee VirusScan Enterprise'] },
        { title: 'Network & protocols', items: ['CIFS/SMB, NFS and AFP/Bonjour', 'FTP, SFTP, TFTP, HTTP, HTTPS, WebDAV, Windows DFS, SNMP', 'iSCSI: up to 256 hosts and 128 LUNs per device', 'Block storage pools: up to 32 LUNs per pool', 'Windows Active Directory, MSCS and Hyper-V Live Migration', 'Three USB 2.0 ports for external expansion'] },
        { title: 'Cloud & advanced features', items: ['EMC Atmos Cloud Connector', 'EMC Avamar deduplication for efficient cloud backup', 'Lenovo EMC Personal Cloud for secure remote access', 'Amazon S3 backup for off-site protection', 'SSD caching (cache pools) for faster reads and writes', 'Lenovo EMC Link mobile app for iOS and Android'] },
      ],
    },
    benefits: [
      { title: 'High capacity', desc: 'Up to 48 TB in a 2U form factor, ready for a growing business.' },
      { title: 'Data protection', desc: 'RAID, hot swap, snapshots and replication keep data safe.' },
      { title: 'Cloud ready', desc: 'Back up off-site to Amazon S3, Atmos and Mozy.' },
      { title: 'Certified', desc: 'Compatible with VMware vSphere, XenServer and Windows Server.' },
    ],
    industries: ['Healthcare (e.g. Hayat National Hospital)', 'Financial services', 'SME businesses', 'Branch offices'],
    integrations: ['VMware vSphere', 'XenServer', 'Hyper-V', 'Active Directory', 'Amazon S3', 'EMC Avamar', 'Acronis'],
    faqs: [
      { q: 'How much data can the PX12-450R hold?', a: 'Up to 48 TB using twelve 4 TB SATA drives in its 12 hot-swap bays. Drives are purchased separately, so capacity can grow as you need it.' },
      { q: 'Which RAID levels are supported?', a: 'RAID 0, 1, 5, 6 and 10, plus hot spare and JBOD, with automatic RAID rebuild when a drive is replaced.' },
      { q: 'Can it be used as storage for VMware?', a: 'Yes. The PX12-450R is certified for VMware vSphere, XenServer and Windows Server/Hyper-V, and provides iSCSI block storage for up to 256 hosts.' },
      { q: 'Does it back up to the cloud?', a: 'Yes. It supports Amazon S3, EMC Atmos and Avamar deduplicating backup, alongside snapshots and replication to another NAS.' },
      { q: 'Do you configure and support it?', a: 'Yes. As an authorised Lenovo EMC partner we supply, configure and deploy the NAS, with a 3-year manufacturer warranty and local support.' },
    ],
    related: ['servers', 'network', 'document-management-system'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'network',
    category: 'Network & Infrastructure',
    navLabel: 'Network & Infrastructure',
    eyebrow: 'Infrastructure solutions',
    title: 'Network & Infrastructure',
    highlight: 'Infrastructure',
    intro:
      'Complete network infrastructure — design, implementation, security and 24/7 monitoring — for reliable, secure and scalable IT environments across Saudi Arabia.',
    metaTitle: 'Network & Infrastructure Solutions KSA | Absolute Solutions',
    metaDescription:
      'Network design, firewalls and IDS/IPS, structured cabling, Wi-Fi 6, hybrid cloud and 24/7 monitoring with a 99.99% uptime SLA across Saudi Arabia.',
    keywords:
      'network infrastructure Saudi Arabia, network solutions Riyadh, structured cabling KSA, enterprise WiFi, firewall installation, network monitoring 24/7, Cisco Fortinet partner Saudi',
    badges: ['99.99% uptime SLA', '24/7 monitoring', 'Zero Trust', 'Wi-Fi 6', 'Hybrid cloud'],
    stats: [
      { value: '99.99%', label: 'Uptime SLA' },
      { value: '24/7', label: 'Monitoring & management' },
      { value: '6', label: 'Technology partners' },
    ],
    overview: {
      heading: 'Complete network infrastructure solutions',
      paragraphs: [
        'We deliver network and infrastructure services that keep IT environments reliable, secure and ready to scale — across the whole lifecycle, from design through implementation to ongoing management.',
        'Our certified network engineers use industry-leading technologies to maximise performance, minimise downtime and protect against threats, for organisations of every size across Saudi Arabia.',
      ],
      glance: [
        'Enterprise network architecture and data centre design',
        'Firewalls, IDS/IPS, VPN and Zero Trust security',
        'Copper and fibre structured cabling, tested and certified',
        'Enterprise Wi-Fi 6 with WPA3 and guest access',
        '24/7 monitoring with real-time alerts and SLA reporting',
      ],
    },
    featuresHeading: 'Key services',
    features: [
      { title: 'Network Design & Implementation', desc: 'Custom network architecture designed and deployed for enterprise environments.', tags: ['Architecture design', 'Deployment', 'Structured cabling', 'Data centre'] },
      { title: 'Network Security', desc: 'Multi-layer security with firewalls, IDS/IPS and threat protection.', tags: ['Firewall', 'IDS / IPS', 'VPN', 'Zero Trust'] },
      { title: 'Cloud Infrastructure', desc: 'Cloud solutions on AWS, Azure and GCP, with hybrid connectivity.', tags: ['AWS', 'Azure', 'GCP', 'Hybrid cloud'] },
      { title: 'Structured Cabling', desc: 'Professional copper and fibre optic cabling for reliable connectivity.', tags: ['Copper cabling', 'Fibre optic', 'Cable management', 'Testing'] },
      { title: 'Wireless Networks', desc: 'Enterprise Wi-Fi with seamless coverage and strong security.', tags: ['Wi-Fi 6', 'Mesh networks', 'Guest access', 'WPA3'] },
      { title: 'Network Monitoring', desc: '24/7 monitoring and proactive management with real-time alerts.', tags: ['24/7 monitoring', 'Performance analytics', 'Alert management', 'SLA reporting'] },
    ],
    flow: {
      heading: 'Our infrastructure lifecycle',
      steps: [
        { title: 'Assess', desc: 'Current network, risks and growth plans.' },
        { title: 'Design', desc: 'Architecture, security and redundancy.' },
        { title: 'Implement', desc: 'Cabling, hardware and configuration.' },
        { title: 'Secure', desc: 'Firewalls, segmentation and Zero Trust.' },
        { title: 'Monitor & manage', desc: '24/7 monitoring with SLA reporting.' },
      ],
    },
    tables: [
      {
        heading: 'Technologies we work with',
        columns: ['Partner', 'Area'],
        rows: [
          ['Cisco', 'Switching & routing'],
          ['Juniper', 'Security & routing'],
          ['Fortinet', 'Firewall & security'],
          ['Palo Alto Networks', 'Next-generation firewall'],
          ['Aruba', 'Wireless & switching'],
          ['VMware', 'Virtualisation & SDN'],
        ],
      },
    ],
    benefits: [
      { title: 'High availability', desc: '99.99% uptime with redundant architecture and failover.' },
      { title: 'Scalability', desc: 'Infrastructure that grows with your business.' },
      { title: 'Enterprise security', desc: 'Multi-layered protection against evolving threats.' },
      { title: 'Cost optimisation', desc: 'Right-sized solutions that keep infrastructure costs under control.' },
    ],
    industries: ['Banks & financial', 'Government', 'Healthcare', 'Education', 'Retail', 'Manufacturing'],
    integrations: ['Cisco', 'Juniper', 'Fortinet', 'Palo Alto', 'Aruba', 'VMware', 'AWS', 'Azure', 'GCP'],
    standards: ['Zero Trust architecture', 'WPA3', 'IDS / IPS', 'SLA-based monitoring'],
    faqs: [
      { q: 'What does your network service include?', a: 'The full lifecycle: network design and implementation, security (firewalls, IDS/IPS, VPN, Zero Trust), structured cabling, enterprise wireless, cloud connectivity and 24/7 monitoring.' },
      { q: 'What uptime do you commit to?', a: 'We design for a 99.99% uptime SLA, using redundant architecture and failover, with 24/7 monitoring and SLA reporting.' },
      { q: 'Which vendors do you work with?', a: 'Cisco, Juniper, Fortinet, Palo Alto Networks, Aruba and VMware, plus AWS, Azure and Google Cloud for hybrid connectivity.' },
      { q: 'Do you install structured cabling?', a: 'Yes. We install, manage and test copper and fibre optic cabling for offices and data centres.' },
      { q: 'Can you monitor our network for us?', a: 'Yes. Our team monitors your network 24/7 with performance analytics and real-time alerts, and manages issues proactively.' },
    ],
    related: ['servers', 'raptor-eye', 'storages'],
  },
];
