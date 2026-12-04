export type ProjectCategory = 'All' | 'AI & RAG' | 'Full-Stack' | 'AI & FinTech';

export interface SocialLink {
  id: 'github' | 'linkedin' | 'leetcode' | 'codeforces';
  label: string;
  url: string; // Leave empty string "" if handle hasn't been added yet
  handle: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  domain: string;
  summary: string;
  bullets: string[];
  stack: string[];
  repoUrl?: string;
}

export interface ContributionItem {
  id: string;
  title: string;
  platformType: string;
  organizations: string[];
  roleLabel: string;
  summary: string;
  bullets: string[];
  architectureFlow: string[];
  stack: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  featured: boolean;
  metricBadge: string;
  summary: string;
  highlights: string[];
  architectureFlow: string[];
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
  visibilityNote?: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  score: string;
  location: string;
  highlights: string[];
}

export interface SkillGroup {
  title: string;
  subtitle: string;
  items: string[];
}

export interface GalleryPhoto {
  id: string;
  src: string;
  caption: string;
  tag?: string;
}

export const PROFILE = {
  name: 'Asra Jamal Ashraf',
  initials: 'AJA',
  headline: 'Building Agentic AI Systems & Full-Stack Platforms.',
  subheadline:
    'Computer Science undergraduate at BIT Mesra engineering RAG copilots, automated evaluation engines, and resilient full-stack products.',
  location: 'India',
  phone: '+91-9931377661',
  email: 'asrajamalashraf@gmail.com',
  availability: 'Open to SWE & AI/ML Opportunities',
  degreeTag: "B.Tech CSE '27 · BIT Mesra · CGPA 8.2",
};

// Add static photos placed in public/photos/ here for permanent deployment
export const INITIAL_GALLERY: GalleryPhoto[] = [];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    url: 'https://github.com/Asra-jml',
    handle: '@Asra-jml',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/asra-jamal-b5b221276/',
    handle: 'asra-jamal-b5b221276',
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    url: 'https://leetcode.com/u/Slayerth/',
    handle: '@Slayerth',
  },
  {
    id: 'codeforces',
    label: 'Codeforces',
    url: 'https://codeforces.com/profile/agentrico09_09',
    handle: '@agentrico09_09',
  },
];

export const HERO_METRICS = [
  {
    value: '475 / 8,050',
    label: 'Docs & Semantic Chunks',
    detail: 'Industrial RAG pipeline with FAISS + citations',
  },
  {
    value: '25 Topics',
    label: 'AI ML/DL Evaluation',
    detail: 'Rubric-driven virtual lab & gap analysis',
  },
  {
    value: '2 Internships',
    label: 'Tata Steel & Cactus.ai',
    detail: 'AI assessment & MERN reporting automation',
  },
  {
    value: '8 Builds',
    label: 'Shipped Repositories',
    detail: '4 Vercel apps + 1 Expo EAS build + Pratibimbh fix',
  },
];

export const CIVIC_CONTRIBUTION: ContributionItem = {
  id: 'prathibimbh',
  title: 'Pratibimbh — Location Intelligence Platform (Live)',
  platformType: 'State-Wide GIS & Telecom Location Platform',
  organizations: [
    'Police Cybercrime Unit',
    '~5,900 Backlog Cleared',
    '57 Automated Tests',
  ],
  roleLabel: 'Bug Fix & Platform Contribution',
  summary:
    'Selected to diagnose and fix a critical SMS-relay bottleneck and contribute reliability improvements to Pratibimbh, an existing live Django/PostgreSQL location-intelligence platform operated by a police cybercrime unit.',
  bullets: [
    'Fixed fragile third-party mobile dependencies (phone-mirroring and SMS-forwarder apps) by re-architecting the dispatch and relay path into a direct server-side wireless ADB pipeline (with an AT-command GSM modem option), eliminating phone-side drops, Android OS permission blocks, and manual syncing.',
    'Added queued bulk request handling with daily limits, de-duplication, retries, allow-list shell-injection validation, and pause/resume controls—enabling the system to process a backlog of ~5,900 queued requests.',
    'Implemented per-operator reply parsing for Airtel, Jio, Vi, and BSNL across DLT prefix variants, querying Android’s SMS provider strictly by configured operator sender IDs so personal messages never leave the device.',
    'Improved central map reliability via retrying HTTP forwarding, idempotent PostgreSQL inserts (INSERT ... WHERE NOT EXISTS), exponential-backoff service recovery, and 57 automated tests using hardware and DB test doubles.',
  ],
  architectureFlow: [
    'Excel Upload (Pandas)',
    'Queued Dispatcher (Wireless ADB / GSM)',
    'Operator Parser (Airtel / Jio / Vi / BSNL)',
    'Folium Heat Maps',
    'Idempotent PostgreSQL → Central Map',
  ],
  stack: [
    'Python 3.11',
    'Django 4.2',
    'PostgreSQL 15',
    'Android ADB (Wireless)',
    'Folium',
    'Pandas',
    'GSM AT / PDU',
    '57 Automated Tests',
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'tata-steel',
    role: 'Trainee',
    company: 'Tata Steel',
    period: 'May 2026 – July 2026',
    domain: 'AI Assessment & EdTech Engineering',
    summary:
      'Engineered an AI-powered virtual ML/DL assessment platform enabling practitioners to solve real-world machine learning scenarios with instant rubric-based evaluation.',
    bullets: [
      'Developed an AI-powered virtual ML/DL assessment platform covering 25 ML topics with instant, rubric-based evaluation.',
      'Implemented personalized gap analysis, progress tracking, dynamic question generation, and AI-driven feedback to elevate practical skill assessment.',
    ],
    stack: ['Python', 'Node.js', 'Express.js', 'SQLite3', 'LLMs', 'Rubric AI'],
    repoUrl: 'https://github.com/Asra-jml/Virtual-Lab-Simulation.git',
  },
  {
    id: 'cactus-ai',
    role: 'SDE Intern',
    company: 'Cactus.ai',
    period: 'May 2026 – July 2026',
    domain: 'Full-Stack Analytics & Automation',
    summary:
      'Built core workflows on a MERN analytics platform to eliminate manual customer reporting overhead through automated visualization and document generation.',
    bullets: [
      'Worked on a full-stack analytics platform using MongoDB, Express.js, React, and Node.js to automate customer report generation workflows.',
      'Designed and integrated data-driven dashboard visualization, CSV export, and automated presentation creation, reducing manual effort and streamlining business reporting.',
    ],
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Data Viz', 'CSV & Deck Export'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'iki',
    title: 'Industrial Knowledge Intelligence',
    subtitle: 'RAG Copilot, Knowledge Graph & Compliance Agents',
    category: 'AI & RAG',
    featured: true,
    metricBadge: '475 Docs · 8,050 Chunks',
    summary:
      'An AI brain unifying scattered industrial plant data into a searchable knowledge system with a RAG copilot, root-cause analysis (RCA), and compliance workflows.',
    highlights: [
      'Natural language querying across 475 industrial documents and 8,050 semantic chunks with source citations.',
      'End-to-end RAG pipeline spanning ingestion, chunking, vector embedding, FAISS retrieval, context assembly, and grounded LLM generation.',
      'Dedicated Knowledge Graph, RCA, and Compliance agent workflows built for plant reliability teams.',
    ],
    architectureFlow: [
      'Document Ingestion',
      '8,050 Semantic Chunks',
      'FAISS Vector Index',
      'Context Builder + Graph',
      'Cited LLM Response',
    ],
    stack: [
      'Python',
      'FastAPI',
      'Next.js',
      'React.js',
      'FAISS',
      'PostgreSQL',
      'LLMs',
      'RAG Architecture',
    ],
    repoUrl: 'https://github.com/Asra-jml/Industrial_Knowledge_Intelligence.git',
    liveUrl: 'https://industrial-knowledge-intelligence-drab.vercel.app/',
  },
  {
    id: 'medisaathi',
    title: 'MediSaathi — AI Medicine Companion',
    subtitle: 'Expo Router · Gemini AI, Voice Input & Caregiver Monitoring',
    category: 'Full-Stack',
    featured: true,
    metricBadge: 'Android EAS Build · Offline-First',
    summary:
      'AI-powered medicine management app for elderly patients with dose schedules, refill tracking, Gemini assistant, voice input, offline support, biometric lock, and caregiver monitoring.',
    highlights: [
      'Helps elderly patients manage medication schedules, track doses, receive reminders, and monitor medicine refills with offline reliability.',
      'Integrates a Google Gemini-powered AI assistant with voice input, biometric authentication, and patient-controlled caregiver monitoring.',
      'Built with Expo Router, TypeScript, NativeWind, and React Native Paper, packaged as an Android cloud build via Expo EAS.',
    ],
    architectureFlow: [
      'Voice / Schedule Input',
      'Offline-First Local Store',
      'Gemini AI Assistant',
      'Reminders + Biometric Lock',
      'Caregiver Monitoring Sync',
    ],
    stack: [
      'React Native',
      'Expo Router',
      'TypeScript',
      'NativeWind',
      'React Native Paper',
      'Google Gemini AI',
      'EAS Build',
    ],
    repoUrl: 'https://github.com/Asra-jml/medisaathi.git',
    liveUrl:
      'https://expo.dev/accounts/doom828/projects/medisaathi/builds/15e50d0f-6756-4d54-b26b-94aff70415df',
    liveLabel: 'EAS Build',
  },
  {
    id: 'ecoloop',
    title: 'EcoLoop (Repack GreenChain)',
    subtitle: 'Circular Packaging Return & Retailer Analytics Platform',
    category: 'Full-Stack',
    featured: true,
    metricBadge: 'Real-Time · Circular Commerce',
    summary:
      'Full-stack sustainability platform connecting customers and retailers to return used packaging for redeemable GreenPoints while optimizing delivery and inventory insights.',
    highlights: [
      'Mobile-responsive customer flow for scheduling packaging pickups/drop-offs and earning redeemable GreenPoints.',
      'Retailer analytics dashboard surfacing top-selling product insights for data-backed inventory planning.',
      'Real-time updates powered by Socket.IO alongside JWT authentication and Prisma + PostgreSQL persistence.',
    ],
    architectureFlow: [
      'Customer Return Flow',
      'JWT Auth & REST API',
      'PostgreSQL + Prisma',
      'Socket.IO Live Sync',
      'Retailer Insights & Rewards',
    ],
    stack: [
      'React',
      'Node.js',
      'Express',
      'Tailwind CSS',
      'PostgreSQL',
      'Prisma ORM',
      'Socket.IO',
      'REST API',
      'JWT',
    ],
    repoUrl: 'https://github.com/Asra-jml/Repack-greenchain.git',
    liveUrl: 'https://ecoloop-nine.vercel.app/',
  },
  {
    id: 'bahikhata',
    title: 'BahiKhata — Financial Reconciliation Engine',
    subtitle: '3-Way Settlement Integrity & Regex-to-SQL Agent',
    category: 'AI & FinTech',
    featured: true,
    metricBadge: '3-Stage Matching · Zero Hallucination',
    summary:
      'Settlement-integrity engine automating Razorpay vs. Bank Statement vs. Internal Ledger matching, fee/GST variance verification, and natural-language ledger querying.',
    highlights: [
      'Reconciles internal payment ledgers, Razorpay settlement data, and bank statements via a mathematical 3-stage matching pipeline.',
      'Recomputes platform fees and GST from versioned schedules to surface under-crediting and fee discrepancies.',
      'Features AI-powered data extraction and a deterministic Regex-to-SQL Agent for hallucination-free ledger queries.',
    ],
    architectureFlow: [
      'Ledger + Razorpay + Bank',
      'Idempotent Ingest',
      '3-Stage Math Matcher',
      'Fee & GST Verifier',
      'Typed Exception List + Regex-to-SQL',
    ],
    stack: ['TypeScript', 'AI Extraction', 'Regex-to-SQL Agent', '3-Stage Matching', 'FinTech'],
    repoUrl: 'https://github.com/Asra-jml/AI-Powered-Financial-Reconciliation-Engine.git',
  },
  {
    id: 'transitops',
    title: 'TransitOps — Fleet Management',
    subtitle: 'Odoo Hackathon · RBAC & State-Machine Fleet Control',
    category: 'Full-Stack',
    featured: false,
    metricBadge: '4 RBAC Roles · State Machines',
    summary:
      'Full-stack fleet operations platform enforcing strict vehicle, driver, and trip state machines with role-based access control and live operational KPIs.',
    highlights: [
      'Four strict RBAC roles (Fleet Manager, Dispatcher, Safety Officer, Financial Analyst) isolating permissions cleanly.',
      'State-machine enforcement across vehicles and drivers prevents double-dispatching or assigning vehicles in maintenance.',
      'End-to-end trip lifecycle (DRAFT → DISPATCHED → COMPLETED) with automated fuel, maintenance, and cost analytics.',
    ],
    architectureFlow: [
      'RBAC Auth (JWT)',
      'Next.js App Router',
      'Express State Machines',
      'Prisma + Neon PostgreSQL',
      'Fleet KPI Analytics',
    ],
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'Prisma ORM',
      'PostgreSQL',
      'JWT',
    ],
    repoUrl: 'https://github.com/Asra-jml/odoo_hackathon.git',
    liveUrl: 'https://transit-opsfrontend-dun.vercel.app/',
  },
  {
    id: 'skilllab',
    title: 'SkillLab AI — Virtual ML/DL Lab',
    subtitle: 'Rubric-Based AI Evaluation & Gap Analysis Engine',
    category: 'AI & RAG',
    featured: false,
    metricBadge: '25 ML Topics · Instant Feedback',
    summary:
      'Interactive virtual ML/DL assessment environment where learners tackle real-world scenarios and receive instructor-grade rubric evaluation and gap analysis.',
    highlights: [
      'Covers 25 practical ML/DL topics spanning Regression, Classification, NLP, and Model Debugging.',
      'Instant AI evaluation engine scoring preprocessing, algorithm selection, metrics, and Python code.',
      'Personalized gap analysis, dynamic question pools, and historical mastery tracking.',
    ],
    architectureFlow: [
      'Dynamic Scenario Pool',
      'Approach + Code Submit',
      'Gemini Rubric Engine',
      'Gap & Mastery Tracker',
    ],
    stack: ['JavaScript', 'Node.js', 'Express.js', 'SQLite3', 'Google Gemini AI', 'HTML5', 'CSS3'],
    repoUrl: 'https://github.com/Asra-jml/Virtual-Lab-Simulation.git',
  },
  {
    id: 'safe-ai',
    title: 'SAFE-ai — Fraud Elimination',
    subtitle: 'Smart AI for Real-Time Transaction Security',
    category: 'AI & FinTech',
    featured: false,
    metricBadge: 'Real-Time ML Inference',
    summary:
      'Machine learning-powered web application built to detect fraudulent financial transactions in real time and safeguard digital payment workflows.',
    highlights: [
      'Evaluates incoming financial transaction features using trained ML classification models.',
      'Clean, user-friendly interface surfacing real-time risk predictions to help prevent fraudulent activity.',
    ],
    architectureFlow: ['Transaction Input', 'Feature Preprocessing', 'ML Classifier', 'Risk Verdict'],
    stack: ['Python', 'Machine Learning', 'Classification Models', 'Web UI'],
    repoUrl: 'https://github.com/Asra-jml/SAFE-ai.git',
  },
  {
    id: 'inventory-ms',
    title: 'Real-Time Inventory Management',
    subtitle: 'Enterprise Logistics Stock & Multi-Channel Alerting',
    category: 'Full-Stack',
    featured: false,
    metricBadge: 'Email + Slack + Browser Alerts',
    summary:
      'Scalable inventory control system inspired by enterprise e-commerce logistics, delivering real-time stock visibility, RBAC security, and automated low-stock alerts.',
    highlights: [
      'Multi-channel alert pipeline supporting Browser notifications, Email (NodeMailer), and Slack Webhooks.',
      'Role-based access control using JWT, bcryptjs, and cookie-based sessions backed by PostgreSQL & Prisma.',
      'Dynamic dashboards and structured seeding/logging scripts for operational clarity.',
    ],
    architectureFlow: [
      'React + Tailwind UI',
      'Express + JWT RBAC',
      'PostgreSQL + Prisma',
      'NodeMailer / Slack / Browser Alerts',
    ],
    stack: [
      'React.js',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'PostgreSQL',
      'Prisma ORM',
      'JWT',
      'NodeMailer',
    ],
    repoUrl: 'https://github.com/Asra-jml/Inventory-Management-System',
    liveUrl: 'https://inventory-management-system-steel-sigma.vercel.app/',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Birla Institute of Technology, Mesra',
    degree: 'Bachelor of Technology in Computer Science and Engineering',
    period: 'Sept 2023 – Sept 2027',
    score: 'CGPA: 8.2',
    location: 'Mesra, Ranchi',
    highlights: [
      'Core coursework: Data Structures & Algorithms, Operating Systems, OOPs (Java), DBMS, Computer Networks.',
    ],
  },
  {
    institution: 'Tarapore School',
    degree: 'Senior Secondary & Secondary (PCM with Biology)',
    period: '2019 – 2021',
    score: '12th: 83.5% · 10th: 90.2%',
    location: 'Jamshedpur, Jharkhand',
    highlights: ['Strong analytical foundation across Physics, Chemistry, Mathematics, and Biology.'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'AI & Agentic Systems',
    subtitle: 'Production RAG, orchestration & applied ML',
    items: ['ML', 'Deep Learning', 'RAG', 'LangChain', 'LangGraph', 'Gen AI', 'Agentic AI', 'FAISS'],
  },
  {
    title: 'Languages & Frameworks',
    subtitle: 'Full-stack web & systems programming',
    items: [
      'C++',
      'Python',
      'JavaScript',
      'TypeScript',
      'SQL',
      'React',
      'Next.js',
      'Node.js',
      'Express',
      'FastAPI',
      'Django',
      'Pandas',
    ],
  },
  {
    title: 'Databases & Architecture',
    subtitle: 'Persistence, real-time & API security',
    items: ['PostgreSQL', 'MongoDB', 'Prisma ORM', 'SQLite', 'Socket.IO', 'REST API', 'JWT', 'Tailwind CSS'],
  },
  {
    title: 'CS Core & Collaboration',
    subtitle: 'Foundations & engineering habits',
    items: [
      'Data Structures & Algorithms',
      'Operating Systems',
      'OOPs (Java)',
      'DBMS',
      'Computer Networks',
      'Problem Solving',
      'Teamwork',
      'Communication',
      'Time Management',
    ],
  },
];
