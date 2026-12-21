/**
 * CENTRAL PORTFOLIO DATA FILE
 * ---------------------------------------------------------------------------
 * Personalized strictly from the provided resume for Prasanna Tayade.
 * Leave optional URLs as empty strings ("") or undefined to hide their
 * corresponding buttons or links automatically.
 */

export interface SocialLink {
  id: string;
  label: string;
  url: string;
  handle?: string;
}

export interface Profile {
  wordmark: string;
  fullName: string;
  role: string;
  tagline: string;
  shortIntro: string;
  location: string;
  email: string;
  phone?: string;
  resumeUrl: string;
  profileImage?: string;
  profileImageAlt?: string;
  availability?: {
    enabled: boolean;
    label: string;
  };
  about: {
    personalIntro: string;
    professionalBackground: string;
    technicalInterests: string;
    careerGoals: string;
    educationSummary: string;
    facts: Array<{
      label: string;
      value: string;
    }>;
  };
  socials: SocialLink[];
}

export interface Project {
  slug: string;
  title: string;
  year: string;
  category: string;
  featured: boolean;
  shortDescription: string;
  problemSolved: string;
  keyFeatures: string[];
  architectureNotes?: string;
  techStack: string[];
  image: string;
  imageAlt: string;
  roleLabel?: string;
  timeline?: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  hasCaseStudy?: boolean;
}

export interface Experience {
  id: string;
  organization: string;
  role: string;
  startDate: string;
  endDate: string;
  location?: string;
  organizationLogo?: string;
  organizationMonogram: string;
  responsibilities: string[];
  verifiedOutcomes: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  years: string;
  location?: string;
  coursework: string[];
  achievements?: string[];
}

export type SkillCategory =
  | 'Forensics & Security Tools'
  | 'Networking & Protocols'
  | 'Integrity & Incident Concepts'
  | 'Systems & Documentation';

export interface Skill {
  name: string;
  category: SkillCategory;
  note?: string;
}

export type AchievementType =
  | 'Award'
  | 'Certification'
  | 'Hackathon'
  | 'Competition'
  | 'Publication';

export interface Achievement {
  id: string;
  type: AchievementType;
  title: string;
  issuer: string;
  date: string;
  description: string;
  evidenceUrl?: string;
  evidenceLabel?: string;
}

export interface PortfolioData {
  profile: Profile;
  projects: Project[];
  experience: Experience[];
  education: Education[];
  skills: Skill[];
  achievements: Achievement[];
  templateNotice: string;
}

export const portfolioData: PortfolioData = {
  templateNotice: '',

  profile: {
    wordmark: 'PT.',
    fullName: 'Prasanna Tayade',
    role: 'Digital Forensics & Incident Response (DFIR) | Cybersecurity Analyst',
    tagline:
      'Evidence-driven investigation, cryptographic integrity, and structured incident documentation.',
    shortIntro:
      'Detail-oriented B.Tech Computer Science student specializing in Cybersecurity, IoT and Blockchain. Hands-on with network traffic analysis, vulnerability assessment, and cryptographic evidence-integrity verification using Nmap, Wireshark, Nessus, and Kali Linux.',
    location: 'Pune, India',
    email: 'prasanna.22310268@viit.ac.in',
    phone: '+91-7350291984',
    resumeUrl: '',
    availability: {
      enabled: true,
      label: 'Seeking a Cyber Forensics Internship',
    },
    about: {
      personalIntro:
        'Detail-oriented B.Tech Computer Science student specializing in Cybersecurity, IoT and Blockchain, seeking a Cyber Forensics Internship.',
      professionalBackground:
        'Hands-on with network traffic analysis, vulnerability assessment and cryptographic evidence-integrity verification, using Nmap, Wireshark, Nessus and Kali Linux for evidence-driven investigation, anomaly detection and structured incident documentation.',
      educationSummary:
        'Pursuing B.Tech in Computer Science (IoT, Cyber Security & Blockchain) at Vishwakarma Institute of Information Technology (VIIT), Pune (2023 – 2027, CGPA: 7.63).',
      technicalInterests:
        'Digital forensics and incident response, packet capture (PCAP) analysis, cryptographic integrity checks, autonomous firewall policies, and post-quantum blockchain security.',
      careerGoals:
        'Writes thorough technical reports and audit trails that support digital forensic workflows and remediation, aiming to contribute to security operations and cyber forensics teams.',
      facts: [
        { label: 'Focus', value: 'DFIR & Cybersecurity' },
        { label: 'Location', value: 'Pune, India' },
        { label: 'Education', value: 'B.Tech CSE (VIIT Pune, 2023 – 2027)' },
        { label: 'Seeking', value: 'Cyber Forensics Internship' },
      ],
    },
    socials: [
      {
        id: 'github',
        label: 'GitHub',
        url: 'https://github.com/Prasanna53ux',
        handle: '@Prasanna53ux',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        url: 'https://www.linkedin.com/in/prasanna-tayade-a96a44378',
        handle: 'in/prasanna-tayade-a96a44378',
      },
    ],
  },

  projects: [
    {
      slug: 'sentinelapi-soc-platform',
      title: 'SentinelAPI: Enterprise SOC & API Security Platform',
      year: 'Final Year Project',
      category: 'SOC & API Security',
      featured: true,
      roleLabel: 'Final Year Project',
      timeline: 'VIIT Pune',
      shortDescription:
        'Enterprise SOC and API security platform focused on tamper-evident communication, real-time threat monitoring, and structured forensic logging.',
      problemSolved:
        'Detects tampering across API communications and preserves evidence integrity while providing structured triage logging to investigate suspicious API activity.',
      keyFeatures: [
        'Evidence Integrity: Implemented HMAC-SHA256 verification and canonical JSON validation to detect tampering and preserve evidence integrity across API communications.',
        'Incident Triage & Monitoring: Built authentication workflows, real-time threat dashboards and structured triage logging to investigate suspicious API activity.',
        'Security Testing: Tested endpoints and integrity with Postman; verified forensic log persistence and record accuracy in PostgreSQL.',
      ],
      techStack: ['Python', 'PostgreSQL', 'Postman', 'HMAC-SHA256', 'REST APIs'],
      image: '/images/project-lattice.jpg',
      imageAlt:
        'Minimalist architectural model of layered glass planes and matte blocks representing API integrity and verification',
      hasCaseStudy: true,
    },
    {
      slug: 'autodefend-firewall-intelligence',
      title: 'AutoDefend: Autonomous Firewall Rule Intelligence System',
      year: 'Academic Capstone',
      category: 'Network Security',
      featured: true,
      roleLabel: 'Academic Capstone',
      timeline: 'VIIT Pune',
      shortDescription:
        'Autonomous firewall prototype replacing static rules with dynamic policies driven by reinforcement learning and live packet analysis.',
      problemSolved:
        'Replaces rigid static firewall rules with dynamic policy generation capable of detecting malicious traffic patterns and isolating live threats rapidly.',
      keyFeatures: [
        'Traffic & Log Analysis: Extracted temporal features from flow logs and live packet captures to detect malicious patterns with 99%+ threat detection accuracy.',
        'Dynamic Policy Generation: Built a firewall prototype replacing static rules with dynamic policies, isolating live threats with sub-120 ms mitigation latency.',
      ],
      techStack: [
        'Python',
        'Reinforcement Learning',
        'Network Security',
        'Wireshark',
        'Nmap',
      ],
      image: '/images/project-atlas.jpg',
      imageAlt:
        'Minimal silver laptop on stone surface showing a clean monochrome network wireframe layout',
      hasCaseStudy: true,
    },
    {
      slug: 'digital-twin-ayurveda-recommendation',
      title: 'Digital Twin for Ayurveda-Based Recommendation System',
      year: 'Academic Project',
      category: 'ML & Simulation',
      featured: false,
      roleLabel: 'Academic Project',
      timeline: 'VIIT Pune',
      shortDescription:
        'Explainable ML recommendation backend integrated with a real-time CoppeliaSim digital twin and automated PDF reporting.',
      problemSolved:
        'Delivers transparent prediction reasoning via SHAP explanations paired with real-time visual simulation cues and downloadable recommendation reports.',
      keyFeatures: [
        'ML & Explainability: Trained and compared Random Forest and Gradient Boosting classifiers on 6,000+ balanced synthetic samples; used SHAP TreeExplainer for transparent prediction reasoning.',
        'Backend & Reporting: Built a FastAPI backend with /api/predict, /api/metrics and /api/report/pdf endpoints for recommendations and downloadable PDF reports.',
        'Digital Twin Simulation: Integrated CoppeliaSim ZMQ client and Lua hooks to drive real-time visual cues from model predictions.',
      ],
      techStack: [
        'Python',
        'FastAPI',
        'Random Forest',
        'Gradient Boosting',
        'SHAP (XAI)',
        'CoppeliaSim',
      ],
      image: '/images/project-verge.jpg',
      imageAlt:
        'Precision drafting tools, matte blocks, and translucent acrylic sheets on warm paper representing simulation and modeling',
      githubUrl:
        'https://github.com/Prasanna53ux/Digital-Twining-For-Ayurveda-Based-Recommendation-System-Using-Coopeliaa',
      hasCaseStudy: true,
    },
  ],

  experience: [
    {
      id: 'elevate-labs',
      organization: 'Elevate Labs',
      role: 'Cyber Security Intern',
      startDate: 'Aug 2025',
      endDate: 'Oct 2025',
      location: 'Remote',
      organizationMonogram: 'EL',
      responsibilities: [
        'Network Packet Inspection: Captured and analyzed live traffic with Wireshark and Nmap to identify port sweeps, unauthorized probes and protocol anomalies.',
        'Vulnerability Assessment: Ran endpoint and network scans with Nessus to detect critical CVEs, misconfigurations and outdated services.',
        'Documentation & Remediation: Compiled audit findings, evidence logs and OS/network documentation into actionable reports supporting policy hardening and access-control improvements.',
      ],
      verifiedOutcomes: [],
    },
  ],

  education: [
    {
      id: 'viit-pune',
      institution: 'Vishwakarma Institute of Information Technology (VIIT), Pune',
      degree: 'B.Tech, Computer Science (IoT, Cyber Security & Blockchain)',
      years: '2023 – 2027',
      coursework: [],
      achievements: ['CGPA: 7.63'],
    },
    {
      id: 'hsc-akola',
      institution: 'Babasaheb Utangle Junior College of Science, Akola',
      degree: 'HSC (Science), Maharashtra State Board',
      years: '2023',
      coursework: [],
      achievements: ['Percentage: 71.67%'],
    },
    {
      id: 'ssc-shegaon',
      institution: 'Mauli School of Scholars, Shegaon',
      degree: 'SSC, Maharashtra State Board',
      years: '2021',
      coursework: [],
      achievements: ['Percentage: 88.60%'],
    },
  ],

  skills: [
    { name: 'Wireshark (Deep Packet Inspection)', category: 'Forensics & Security Tools' },
    { name: 'Nmap', category: 'Forensics & Security Tools' },
    { name: 'Nessus', category: 'Forensics & Security Tools' },
    { name: 'Kali Linux', category: 'Forensics & Security Tools' },
    { name: 'Postman', category: 'Forensics & Security Tools' },

    { name: 'TCP/IP', category: 'Networking & Protocols' },
    { name: 'Port Scanning', category: 'Networking & Protocols' },
    { name: 'Network Flow Analysis', category: 'Networking & Protocols' },
    { name: 'ACLs', category: 'Networking & Protocols' },
    { name: 'Packet Capture (PCAP) Analysis', category: 'Networking & Protocols' },

    { name: 'HMAC-SHA256 Verification', category: 'Integrity & Incident Concepts' },
    { name: 'Canonical JSON Validation', category: 'Integrity & Incident Concepts' },
    { name: 'CVE Identification', category: 'Integrity & Incident Concepts' },
    { name: 'Incident Triage', category: 'Integrity & Incident Concepts' },
    { name: 'Authentication Mechanisms', category: 'Integrity & Incident Concepts' },

    { name: 'Linux (Kali)', category: 'Systems & Documentation' },
    { name: 'Windows', category: 'Systems & Documentation' },
    { name: 'OS-level Documentation', category: 'Systems & Documentation' },
    { name: 'Remediation Reporting', category: 'Systems & Documentation' },
    { name: 'Audit Trail Logging', category: 'Systems & Documentation' },
  ],

  achievements: [
    {
      id: 'pub-cl-hitl',
      type: 'Publication',
      title:
        'A Continuous, Localized Human-in-the-Loop (CL-HITL) Framework for Clinical Radiology [Accepted]',
      issuer: 'ICRTET 2026 | Co-author',
      date: '2026',
      description:
        'Co-authored an empirical paper proposing an asynchronous human-in-the-loop design with localized validation checkpoints to cut false alarms while maintaining diagnostic accuracy.',
    },
    {
      id: 'pub-quantum-blockchain',
      type: 'Publication',
      title: 'Blockchain in Quantum Computing (Research Paper)',
      issuer: 'Research Paper',
      date: '',
      description:
        "Investigated the impact of Shor's and Grover's algorithms on blockchain cryptographic primitives and consensus mechanisms. Evaluated quantum-resistant approaches to preserve ledger immutability, digital signatures and long-term data integrity.",
    },
    {
      id: 'comp-mhtechin',
      type: 'Competition',
      title: 'Innovation Challenge 2025 — Finalist / Participant',
      issuer: 'MHTECHIN',
      date: '2025',
      description: 'Finalist / Participant in the MHTECHIN Innovation Challenge 2025.',
    },
    {
      id: 'cert-ccna',
      type: 'Certification',
      title: 'CCNAv7: Introduction to Networks',
      issuer: 'Cisco',
      date: '',
      description: 'Networking fundamentals certification from Cisco.',
    },
    {
      id: 'cert-leaps',
      type: 'Certification',
      title: 'Machine Learning – Linear Regression',
      issuer: 'LEAPS (Analyttica)',
      date: '',
      description: 'Certification in linear regression fundamentals for machine learning.',
    },
    {
      id: 'cert-nasscom',
      type: 'Certification',
      title: 'Exploratory Data Analysis and Generative AI',
      issuer: 'nasscom',
      date: '',
      description: 'Certification covering exploratory data analysis and generative AI.',
    },
    {
      id: 'cert-figma',
      type: 'Certification',
      title: 'Figma',
      issuer: "Let's Upgrade",
      date: '',
      description: 'Certification in Figma interface design workflows.',
    },
    {
      id: 'cert-coursera',
      type: 'Certification',
      title: 'Web Development',
      issuer: 'Coursera',
      date: '',
      description: 'Web development certification completed on Coursera.',
    },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  'Forensics & Security Tools',
  'Networking & Protocols',
  'Integrity & Incident Concepts',
  'Systems & Documentation',
];
