import portraitImg from '@/assets/images/john-mfula-portrait.jpg';
import eczStudyToolImg from '@/assets/images/ecz-study-tool.png';
import uczHymnBookImg from '@/assets/images/ucz-bemba-hymn-book.png';

export interface StatItem {
  value: string;
  numericValue: number;
  suffix: string;
  label: string;
}

export interface ExpertisePillar {
  id: string;
  title: string;
  description: string;
  icon: 'smartphone' | 'database' | 'webhook' | 'search';
}

export interface SkillMetric {
  name: string;
  level: number;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: SkillMetric[];
}

export interface TechGroup {
  id: string;
  label: string;
  items: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  summary: string;
  highlights?: string[];
  current?: boolean;
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  description: string;
  honor?: string;
}

export interface CertificationItem {
  year: string;
  name: string;
  provider: string;
  institution: string;
  description: string;
  credentialUrl?: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: 'Web Application' | 'Digital Platform';
  filterGroup: 'live' | 'fintech';
  year: string;
  liveUrl?: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  shortDescription: string;
  fullDescription: string[];
  highlights: string[];
  capabilities: string[];
}

export interface EnterpriseSystemItem {
  id: string;
  title: string;
  domain: string;
  description: string;
  capabilities: string[];
  icon: 'landmark' | 'repeat' | 'trending' | 'shield';
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  icon: 'layers' | 'code' | 'smartphone' | 'webhook' | 'megaphone' | 'graduation';
  deliverables: {
    title: string;
    description: string;
  }[];
  process: {
    step: string;
    title: string;
    description: string;
  }[];
  technologies: string[];
  idealFor: string[];
}

export const SITE_META = {
  name: 'John Mfula',
  shortName: 'JM',
  role: 'Full Stack Software Engineer',
  subtitle: 'Full Stack Software Developer & Database Designer',
  location: 'Lusaka, Zambia',
  availability: 'Available for projects',
  email: 'mfulajohn360@gmail.com',
  phoneDisplay: '+260764209396',
  phoneHref: '+260764209396',
  canonicalUrl: 'https://johnmfula.com/',
  portrait: {
    src: portraitImg,
    alt: 'John Mfula — Full Stack Software Engineer working at his laptop',
    width: 1024,
    height: 1024,
  },
  social: {
    linkedin: 'https://www.linkedin.com/in/johnmfula360',
    facebook: 'https://web.facebook.com/john.mfula.92/',
    github: 'https://github.com/johnmfula',
    credly: 'https://www.credly.com/users/john-mfula',
  },
  // Original commercial footerTagline:
  // footerTagline:
  //   'Software Engineer · Full Stack Software Developer · Freelance Software Engineer · Custom Software Development · Software Consultant · SEO Specialist',
  footerTagline:
    'Software Engineer · Full Stack Software Developer · Fintech Systems & API Architecture · Database Designer',
};

export const HERO_CONTENT = {
  // Original commercial eyebrow:
  // eyebrow: 'Full Stack Software Engineer & Fintech Systems Consultant',
  eyebrow: 'Full Stack Software Engineer & Fintech Systems Architect',
  headlineLead: 'Engineering resilient software,',
  headlineAccent: 'fintech platforms & APIs.',
  leadParagraph:
    'I am a results-driven Full Stack Software Engineer specializing in custom software, web and mobile applications, APIs, and fintech platforms. I bring proven experience delivering high-impact solutions across the financial and banking sectors—including fintech system integration, automation, payment infrastructure, and core banking systems.',
  supportingParagraph:
    'From fund management, loan management, and brokerage trading platforms to automated POS settlement, NFS switch integrations, bulk account onboarding, and secure interbank and mobile money transactions, I deliver scalable, secure, and high-performance solutions for startups, enterprises, and financial institutions.',
  floatingBadges: [
    { label: 'Web Development', icon: 'code' as const },
    { label: 'Mobile Development', icon: 'smartphone' as const },
    { label: 'API & Fintech Integration', icon: 'webhook' as const },
  ],
  stats: [
    { value: '25+', numericValue: 25, suffix: '+', label: 'Projects Completed' },
    { value: '6+', numericValue: 6, suffix: '+', label: 'Years Experience' },
    // Temporarily disabled commercial stat:
    // { value: '15+', numericValue: 15, suffix: '+', label: 'Happy Clients' },
  ] satisfies StatItem[],
};

export const ABOUT_CONTENT = {
  heading: "Hi, I'm John Mfula",
  subtitle: 'Full Stack Software Developer & Database Designer',
  paragraphs: [
    // Original commercial paragraph 1:
    // 'I am a results-driven Full Stack Software Engineer and software consultant focused on building scalable, secure, and high-performance digital products. I specialize in custom software development, web and mobile applications, APIs, and fintech platforms, with proven experience delivering high-impact solutions in the financial and banking sectors.',
    'I am a results-driven Full Stack Software Engineer focused on building scalable, secure, and high-performance digital products. I specialize in custom software development, web and mobile applications, APIs, and fintech platforms, with proven experience delivering high-impact solutions in the financial and banking sectors.',
    'My work spans fund management, loan management, brokerage trading, and payment systems, including automated POS settlement, NFS switch integrations, bulk account onboarding, and secure interbank and mobile money transactions. I bring deep expertise in fintech system integration, automation, payment infrastructure, and core banking systems.',
    'Beyond coding, I focus on solving real business problems—designing systems that are maintainable, scalable, and built for growth. From backend architecture and relational database design to clean user interfaces and mobile experiences, I work across the entire product lifecycle.',
    'What sets me apart is a product-focused mindset. I consider scalability, security, performance, and user experience from day one. Having grown from junior to senior engineering roles while collaborating with teams and supporting large production systems, I build software designed for long-term reliability.',
    // Original commercial paragraph 5:
    // 'I enjoy working closely with clients and teams, communicating clearly, and continuously learning to stay effective in a fast-moving technology landscape. Whether you need a hands-on software engineer or an experienced software consultant, my goal is straightforward: build software that works reliably, scales efficiently, and delivers real value.',
    'I enjoy working closely with engineering teams and stakeholders, communicating clearly, and continuously learning to stay effective in a fast-moving technology landscape. My goal is straightforward: build software that works reliably, scales efficiently, and delivers real value.',
  ],
  quote:
    'Great design comes from understanding users, applying empathy, and evolving through continuous feedback and real-world use.',
  expertise: [
    {
      id: 'mobile-web',
      title: 'Mobile & Web Design',
      description:
        'Responsive interfaces and seamless user experiences across both mobile applications and modern web platforms.',
      icon: 'smartphone',
    },
    {
      id: 'systems-db',
      title: 'Systems & Database Design',
      description:
        'Scalable architecture, consistent component systems, and normalized relational database schemas engineered for integrity.',
      icon: 'database',
    },
    {
      id: 'api-dev',
      title: 'API Development & Integration',
      description:
        'Building robust, secure APIs for custom systems and seamless integrations with payment rails and third-party services.',
      icon: 'webhook',
    },
    {
      id: 'seo',
      title: 'Search Engine Optimization (SEO)',
      description:
        'Technical SEO, structured markup, and performance tuning that improve how websites rank and appear in search engines.',
      icon: 'search',
    },
  ] satisfies ExpertisePillar[],
  collaborationCta: {
    heading: "Let's create something remarkable together.",
    description:
      "Whether you're modernizing an existing platform or building a new product from scratch, I'd love to explore how we can bring your vision to life.",
  },
};

export const SKILLS_INTRO =
  'A versatile Software Engineer and Full Stack Software Developer with strong hands-on experience taking custom web applications, mobile apps, backend systems, and API integrations from concept to production.';

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'technical',
    title: 'Technical Expertise',
    subtitle: 'Core software engineering, architecture & database mastery',
    skills: [
      { name: 'Full-Stack Development', level: 99 },
      { name: 'Database Design', level: 95 },
      { name: 'Cloud Architecture', level: 88 },
    ],
  },
  {
    id: 'design',
    title: 'Creative Design',
    subtitle: 'Visual hierarchy, interface craftsmanship & user experience',
    skills: [
      { name: 'UI/UX Design', level: 94 },
      { name: 'Brand Identity', level: 86 },
    ],
  },
  {
    id: 'leadership',
    title: 'Strategic Leadership',
    subtitle: 'Technical direction, execution & team collaboration',
    skills: [
      { name: 'Team Coordination', level: 96 },
      { name: 'Project Management', level: 90 },
    ],
  },
];

export const TECH_STACK_GROUPS: TechGroup[] = [
  {
    id: 'backend',
    label: 'Backend & Frameworks',
    items: [
      'Elixir Phoenix Framework',
      'PHP Laravel Framework',
      'Python Django Framework',
      'AJAX',
    ],
  },
  {
    id: 'frontend-mobile',
    label: 'Frontend & Mobile',
    items: [
      'React',
      'Next.js',
      'React Native',
      'Flutter Dart Framework',
      'JavaScript',
      'HTML5 / CSS',
      'Tailwind CSS',
      'Bootstrap 5',
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    items: [
      'SQL',
      'PostgreSQL Database',
      'Microsoft SQL Server Database',
      'MySQL Database',
      'Oracle Database',
    ],
  },
  {
    id: 'devops-design',
    label: 'DevOps & Design',
    items: ['Docker', 'DevOps', 'Figma'],
  },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    period: '2024 – Present',
    role: 'Senior Software Developer',
    company: 'Probase Limited',
    current: true,
    summary:
      'Leading the design, development, and optimization of scalable, high-performance custom software solutions that solve real business problems. Playing a central role in architectural decisions, software design, code quality, and technical direction while collaborating closely with cross-functional teams to deliver reliable, secure production systems.',
    highlights: [
      'Team Leadership',
      'Strategic Planning',
      'Creative Vision',
      'Debugging & System Testing',
      'Deployment & Maintenance',
    ],
  },
  {
    period: '2022 – 2024',
    role: 'Junior Software Developer & IT Support',
    company: 'Probase Limited',
    summary:
      'Supported the development, maintenance, and continuous improvement of software systems while providing reliable technical support to ensure smooth day-to-day IT operations. Strengthened foundational engineering practices alongside senior engineers across enterprise software projects.',
  },
  {
    period: '2019 – 2022',
    role: 'Junior Software Developer',
    company: 'Probase Limited',
    summary:
      'Contributed to the design, development, testing, and maintenance of production software applications while rapidly expanding full-stack engineering capabilities and collaborative software delivery skills.',
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    period: '2017 – 2019',
    degree: 'Diploma in Computer Science',
    institution: 'Evelyn Hone College',
    honor: 'Merit',
    description:
      'Built a strong foundation in software development, computer systems, C++, HTML, CSS, JavaScript, PHP, MySQL, C#, databases, systems analysis, and information technology—combining theory with hands-on practical engineering.',
  },
];

export const CERTIFICATIONS_LIST: CertificationItem[] = [
  {
    year: '2019',
    name: 'CCNA Routing and Switching: Introduction to Networks',
    provider: 'Cisco Networking Academy',
    institution: 'Evelyn Hone College of Applied Arts and Commerce',
    description:
      'Configured switches and routers, designed IP addressing and subnetting schemes, implemented network connectivity and monitoring tools, and applied TCP/IP networking models and foundational security practices through hands-on labs.',
    credentialUrl: SITE_META.social.credly,
  },
  {
    year: '2019',
    name: 'IT Essentials',
    provider: 'Cisco Networking Academy',
    institution: 'Evelyn Hone College of Applied Arts and Commerce',
    description:
      'Gained comprehensive practical foundations in computer hardware, operating systems, mobile devices, networking, and enterprise IT troubleshooting and support.',
    credentialUrl: SITE_META.social.credly,
  },
];

export const LIVE_PROJECTS: ProjectItem[] = [
  {
    slug: 'ecz-study-tool',
    title: 'ECZ Study Tool',
    category: 'Web Application',
    filterGroup: 'live',
    year: '2022',
    liveUrl: 'https://eczstudytool.com/',
    image: eczStudyToolImg,
    imageAlt: 'ECZ Study Tool e-learning platform interface for Zambian students',
    imageWidth: 1024,
    imageHeight: 683,
    shortDescription:
      'An e-learning platform helping Zambian secondary school learners prepare for ECZ examinations with past papers, tutorials, interactive quizzes, and revision resources.',
    fullDescription: [
      'ECZ Study Tool is an e-learning platform designed to help Zambian primary and secondary school learners prepare effectively for Examinations Council of Zambia (ECZ) examinations.',
      'The platform brings together past examination papers, structured solutions, calculators, interactive quizzes, and revision materials in one accessible web interface—enabling students to study smarter, track their progress, and build confidence ahead of exams.',
    ],
    highlights: [
      'Structured access to ECZ past examination papers and worked solutions',
      'Interactive quiz workflows and study calculators for self-assessment',
      'Clean, fast-loading responsive experience accessible on student devices',
      'SEO-structured educational content for easy discovery by learners',
    ],
    capabilities: ['Full-Stack Web App', 'E-Learning', 'Interactive Quizzes', 'SEO'],
  },
  {
    slug: 'ucz-bemba-hymn-book',
    title: 'UCZ Bemba Hymn Book',
    category: 'Digital Platform',
    filterGroup: 'live',
    year: '2025',
    liveUrl: 'https://uczbembahymnbook.com/',
    image: uczHymnBookImg,
    imageAlt: 'UCZ Bemba Hymn Book digital hymn search platform interface',
    imageWidth: 1024,
    imageHeight: 683,
    shortDescription:
      'A digital hymn application preserving United Church of Zambia hymns in the Bemba language, with instant search by hymn number or title, favorites, and mobile-first readability.',
    fullDescription: [
      'UCZ Bemba Hymn Book is a digital hymn application built to preserve and expand access to United Church of Zambia hymns in the Bemba language.',
      'Designed for effortless everyday use during worship and personal study, it offers fast search by hymn number or title, quick-access shortcuts, favorites management, and Bible quiz features across mobile and desktop screens.',
    ],
    highlights: [
      'Instant hymn lookup by number or Bemba title with quick-search shortcuts',
      'Favorites bookmarking and organized full-catalog browsing',
      'Integrated Bible Quiz feature for community engagement',
      'Clean, high-contrast mobile-first typography for effortless reading during worship',
    ],
    capabilities: ['Web Platform', 'Instant Search', 'Mobile-First UX', 'Digital Preservation'],
  },
];

export const ENTERPRISE_SYSTEMS: EnterpriseSystemItem[] = [
  {
    id: 'payment-switch',
    title: 'Payment Infrastructure & Switch Integrations',
    domain: 'Banking & Payments',
    icon: 'repeat',
    description:
      'Engineered automated POS settlement workflows, National Financial Switch (NFS) integrations, and secure interbank and mobile money transaction rails built for high reliability and auditability.',
    capabilities: ['NFS Switch Integration', 'Automated POS Settlement', 'Interbank & Mobile Money'],
  },
  {
    id: 'core-banking',
    title: 'Core Banking & Bulk Onboarding Automation',
    domain: 'Financial Institutions',
    icon: 'landmark',
    description:
      'Designed fintech integration layers connecting core banking platforms with automated bulk account onboarding pipelines, reducing manual operational overhead while maintaining strict data integrity.',
    capabilities: ['Core Banking Systems', 'Bulk Account Onboarding', 'Workflow Automation'],
  },
  {
    id: 'fund-loan',
    title: 'Fund & Loan Management Platforms',
    domain: 'Fintech Platforms',
    icon: 'shield',
    description:
      'Built and deployed end-to-end fund management and loan management software supporting lifecycle administration, relational ledger design, reporting, and role-based access control.',
    capabilities: ['Fund Management', 'Loan Lifecycle', 'Relational Ledger Design'],
  },
  {
    id: 'brokerage',
    title: 'Brokerage Trading & Financial Portals',
    domain: 'Capital Markets',
    icon: 'trending',
    description:
      'Developed brokerage trading platforms and enterprise web portals backed by resilient APIs, SQL/PostgreSQL/MSSQL/Oracle databases, and clean operational interfaces.',
    capabilities: ['Brokerage Trading', 'Enterprise APIs', 'Multi-RDBMS Architecture'],
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    slug: 'business-software-automation',
    title: 'Custom Business Software & Automation',
    shortTitle: 'Business Software & ERP',
    tagline: 'Integrated ERP, inventory, CRM, HR, payroll, and workflow automation systems built around how your organisation actually operates.',
    summary:
      'Replace fragmented spreadsheets and manual bottlenecks with custom-engineered business management systems. I design and build integrated ERP modules, inventory and sales control platforms, HR and payroll automation, custom CRM pipelines, approval workflows, and real-time executive reporting tailored for Zambian and international organisations.',
    icon: 'layers',
    deliverables: [
      {
        title: 'Custom ERP & Operations Modules',
        description:
          'Unified platforms connecting finance, procurement, inventory, sales, and department workflows around a single relational source of truth.',
      },
      {
        title: 'Inventory, Sales & CRM Systems',
        description:
          'Real-time stock movements, reorder alerts, supplier purchase orders, invoicing, customer interaction history, and structured sales pipelines.',
      },
      {
        title: 'HR, Leave & Payroll Automation',
        description:
          'Centralised employee records, role-based leave and expense approvals, configurable payroll preparation workflows, payslips, and audit trails.',
      },
      {
        title: 'Workflow Automation & Executive Analytics',
        description:
          'Multi-stage digital approvals, automated notifications, role-based permissions, and live management dashboards for operational clarity.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Operational Discovery & Audit',
        description:
          'Map existing spreadsheets, manual bottlenecks, approval rules, integration needs, and user roles before proposing software scope.',
      },
      {
        step: '02',
        title: 'System & Database Architecture',
        description:
          'Design modular software boundaries, normalised relational schemas, security permissions, and phased rollout milestones.',
      },
      {
        step: '03',
        title: 'Iterative Build & Validation',
        description:
          'Deliver working modules in structured milestones with hands-on stakeholder testing, data migration planning, and verification.',
      },
      {
        step: '04',
        title: 'Deployment, Training & Support',
        description:
          'Roll out cleanly with role-based onboarding, documentation, monitoring, and structured post-launch maintenance.',
      },
    ],
    technologies: [
      'Elixir Phoenix',
      'PHP Laravel',
      'Python Django',
      'React',
      'PostgreSQL',
      'SQL Server',
      'REST APIs',
      'Docker',
    ],
    idealFor: [
      'SMEs, retail, and wholesale businesses outgrowing spreadsheets',
      'Schools, financial institutions, and corporate teams automating internal approvals',
      'Organisations needing custom ERP, inventory, CRM, or HR/payroll systems with full data ownership',
    ],
  },
  {
    slug: 'web-development',
    title: 'Web Development',
    shortTitle: 'Web Development',
    tagline: 'Fast, secure, and scalable web applications engineered for real-world growth.',
    summary:
      'As a full-stack web developer, I design and build fast, secure, and responsive web applications that deliver clear user experiences across all devices. Every solution is crafted with clean architecture, modern frameworks, and strong technical SEO fundamentals.',
    icon: 'code',
    deliverables: [
      {
        title: 'Custom Full-Stack Web Applications',
        description:
          'End-to-end web platforms built with React, Next.js, Elixir Phoenix, Laravel, or Django tailored to your business workflows.',
      },
      {
        title: 'Responsive & Accessible Interfaces',
        description:
          'Mobile-first layouts engineered with Tailwind CSS and semantic HTML5 for crisp rendering across desktop, tablet, and smartphone screens.',
      },
      {
        title: 'Database & Backend Architecture',
        description:
          'Normalized relational database design across PostgreSQL, SQL Server, MySQL, and Oracle built for integrity and scale.',
      },
      {
        title: 'Performance & SEO Foundation',
        description:
          'Fast load times, clean metadata, structured data, and maintainable deployment pipelines ready for long-term growth.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Discovery & Architecture',
        description:
          'Clarify business goals, user workflows, security requirements, and database/system architecture before writing code.',
      },
      {
        step: '02',
        title: 'Interface & Prototype Design',
        description:
          'Translate requirements into clean, user-centered UI layouts and component structures using Figma and rapid prototyping.',
      },
      {
        step: '03',
        title: 'Full-Stack Implementation',
        description:
          'Develop modular frontend, backend, and database layers with rigorous debugging, testing, and code quality checks.',
      },
      {
        step: '04',
        title: 'Deployment & Ongoing Support',
        description:
          'Launch cleanly with Docker/DevOps best practices, monitoring, and structured post-launch maintenance.',
      },
    ],
    technologies: [
      'React',
      'Next.js',
      'Elixir Phoenix',
      'PHP Laravel',
      'Python Django',
      'Tailwind CSS',
      'PostgreSQL',
      'Docker',
    ],
    idealFor: [
      'Startups launching custom SaaS or customer portals',
      'Financial institutions and enterprises modernizing legacy web tools',
      'Organizations seeking fast, SEO-ready digital platforms',
    ],
  },
  {
    slug: 'mobile-development',
    title: 'Mobile Development',
    shortTitle: 'Mobile Apps',
    tagline: 'Cross-platform Android and iOS apps focused on speed, usability, and reliability.',
    summary:
      'I build high-quality, user-friendly mobile applications delivering seamless performance across Android and iOS platforms. From concept and UI design through API integration, testing, and deployment, every app is engineered for speed, security, and maintainability.',
    icon: 'smartphone',
    deliverables: [
      {
        title: 'Cross-Platform Android & iOS Apps',
        description:
          'Single-codebase mobile applications built with Flutter (Dart) and React Native for rapid, consistent delivery across platforms.',
      },
      {
        title: 'Intuitive Mobile UI/UX',
        description:
          'Touch-friendly navigation, clean visual hierarchy, and smooth responsiveness tailored for real-world mobile usage.',
      },
      {
        title: 'Secure Backend & API Connectivity',
        description:
          'Reliable integration with authentication systems, payment gateways, push workflows, and enterprise backend APIs.',
      },
      {
        title: 'Testing & Store Readiness',
        description:
          'Comprehensive device testing, performance profiling, and deployment preparation for smooth production rollouts.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Product Scoping',
        description:
          'Define target platforms, core user journeys, offline/connectivity needs, and backend API contracts.',
      },
      {
        step: '02',
        title: 'Mobile Experience Design',
        description:
          'Design crisp, thumb-friendly screens and component patterns aligned with platform ergonomics.',
      },
      {
        step: '03',
        title: 'App Engineering & Integration',
        description:
          'Build responsive Flutter or React Native interfaces wired to secure backend services and real-time data.',
      },
      {
        step: '04',
        title: 'QA & Release',
        description:
          'Validate across screen sizes, resolve edge cases, and support store release and ongoing iteration.',
      },
    ],
    technologies: ['Flutter (Dart)', 'React Native', 'REST APIs', 'Figma', 'PostgreSQL', 'Laravel / Phoenix'],
    idealFor: [
      'Businesses expanding digital services to mobile-first audiences',
      'Fintech & payment products requiring secure customer mobile apps',
      'Community, education, and utility apps targeting Android & iOS',
    ],
  },
  {
    slug: 'api-development-integration',
    title: 'API Development & Integration',
    shortTitle: 'APIs & Integrations',
    tagline: 'Secure, well-documented APIs and high-reliability fintech system integrations.',
    summary:
      'I design and build secure, scalable, and well-documented APIs that enable seamless communication between applications and enterprise systems—from custom RESTful services to payment gateways, core banking platforms, NFS switches, and mobile money providers.',
    icon: 'webhook',
    deliverables: [
      {
        title: 'Custom RESTful API Architecture',
        description:
          'Cleanly versioned, secure backend APIs with clear documentation, validation, and predictable error handling.',
      },
      {
        title: 'Payment & Fintech Switch Integrations',
        description:
          'Production-tested integrations for payment gateways, mobile money rails, interbank transfers, POS settlement, and NFS switches.',
      },
      {
        title: 'Core Banking & Enterprise Connectors',
        description:
          'Middleware and automated pipelines bridging legacy core systems, bulk onboarding workflows, and modern applications.',
      },
      {
        title: 'Data Integrity & Security Controls',
        description:
          'Idempotent transaction handling, reconciliation logging, authentication hardening, and relational audit trails.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Contract & Security Review',
        description:
          'Audit third-party specifications, authentication flows, settlement rules, and failure recovery requirements.',
      },
      {
        step: '02',
        title: 'Schema & Endpoint Design',
        description:
          'Model database tables, payload schemas, idempotency keys, and integration boundaries for clean maintainability.',
      },
      {
        step: '03',
        title: 'Implementation & Sandbox Testing',
        description:
          'Build robust connectors and verify every happy path, timeout, retry, and edge case in staging environments.',
      },
      {
        step: '04',
        title: 'Production Cutover & Monitoring',
        description:
          'Deploy with structured logging, clear API documentation, and operational observability.',
      },
    ],
    technologies: [
      'Elixir Phoenix',
      'PHP Laravel',
      'Python Django',
      'PostgreSQL',
      'Microsoft SQL Server',
      'Oracle DB',
      'Docker',
    ],
    idealFor: [
      'Fintech startups and financial institutions integrating payment rails',
      'Enterprises connecting internal databases, ERPs, or core banking systems',
      'Product teams needing a dependable backend API for web and mobile apps',
    ],
  },
  {
    slug: 'digital-seo-marketing',
    title: 'Digital & SEO Marketing',
    shortTitle: 'Digital & SEO',
    tagline: 'Data-driven search visibility, technical SEO, and sustainable organic growth.',
    summary:
      'I help businesses grow their online visibility, attract the right audience, and convert traffic into customers through strategic digital and SEO marketing solutions—combining technical site optimization, content strategy, and analytics tracking.',
    icon: 'megaphone',
    deliverables: [
      {
        title: 'Technical SEO Audits & Fixes',
        description:
          'Improve crawlability, semantic structure, Core Web Vitals, canonical URLs, XML sitemaps, and structured JSON-LD data.',
      },
      {
        title: 'On-Page Optimization',
        description:
          'Refine page titles, meta descriptions, heading hierarchy, internal linking, and keyword alignment without sacrificing readability.',
      },
      {
        title: 'Analytics & Performance Tracking',
        description:
          'Set up clean Google Analytics instrumentation and measurable conversion tracking to guide ongoing decisions.',
      },
      {
        title: 'Sustainable Growth Strategy',
        description:
          'Practical, long-term visibility improvements aligned with your target market and digital product goals.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Baseline Audit',
        description:
          'Evaluate current search indexing, page speed, metadata quality, and competitive positioning.',
      },
      {
        step: '02',
        title: 'Technical & Content Roadmap',
        description:
          'Prioritize high-impact technical fixes, structured data additions, and content refinements.',
      },
      {
        step: '03',
        title: 'Implementation',
        description:
          'Apply clean code-level SEO enhancements, performance tuning, and analytics instrumentation.',
      },
      {
        step: '04',
        title: 'Measure & Iterate',
        description:
          'Review search performance and traffic quality to continuously sharpen organic acquisition.',
      },
    ],
    technologies: ['Technical SEO', 'Schema.org JSON-LD', 'Google Analytics', 'Core Web Vitals', 'HTML5 Semantics'],
    idealFor: [
      'Businesses wanting stronger search engine visibility for their services',
      'Product owners launching a new web platform and needing day-one SEO readiness',
      'Existing sites struggling with slow performance or poor indexing',
    ],
  },
  {
    slug: 'academic-project-assistance',
    title: 'Academic Project Assistance',
    shortTitle: 'Academic Mentorship',
    tagline: 'Structured coding mentorship, debugging support, and project guidance for students.',
    summary:
      'Struggling with a school coding project or programming assignment? I help students break down complex software concepts, troubleshoot and fix bugs, and walk through architecture step by step so you genuinely understand the material and submit polished, high-quality work.',
    icon: 'graduation',
    deliverables: [
      {
        title: 'Concept Breakdown & Architecture Guidance',
        description:
          'Clear, patient explanations of data structures, relational databases, web frameworks, and system design requirements.',
      },
      {
        title: 'Debugging & Code Review',
        description:
          'Identify root causes behind stubborn errors, refactor messy code, and learn practical debugging habits.',
      },
      {
        title: 'Step-by-Step Project Walkthroughs',
        description:
          'Guided milestones from problem statement and database ERD through working implementation and presentation prep.',
      },
      {
        title: 'Practical Engineering Habits',
        description:
          'Learn clean code organization, version control basics, and documentation so you can confidently defend your project.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Review Assignment Brief',
        description:
          'Walk through project requirements, grading criteria, and current blockers together.',
      },
      {
        step: '02',
        title: 'Plan Milestones',
        description:
          'Break the project into manageable, understandable steps with realistic checkpoints.',
      },
      {
        step: '03',
        title: 'Guided Implementation & Debugging',
        description:
          'Work through core code, database queries, and bug fixes while explaining the reasoning behind each decision.',
      },
      {
        step: '04',
        title: 'Final Polish & Demo Prep',
        description:
          'Test edge cases, tidy up documentation, and ensure you can explain every part of your solution clearly.',
      },
    ],
    technologies: ['JavaScript', 'React', 'PHP / Laravel', 'Python / Django', 'SQL / MySQL / PostgreSQL', 'C++ / C#', 'Flutter'],
    idealFor: [
      'Computer Science & IT students working on capstone or semester projects',
      'Learners stuck on debugging web, mobile, or database assignments',
      'Students seeking clear mentorship to strengthen practical coding skills',
    ],
  },
];

export const NAV_LINKS = [
  { id: 'hero', label: 'Home', to: '/' },
  { id: 'about', label: 'About', to: null },
  // Temporarily disabled commercial Services navigation link:
  // { id: 'services', label: 'Services', to: null },
  { id: 'projects', label: 'Projects', to: null },
  { id: 'insights', label: 'Engineering Insights', to: '/insights/' },
  { id: 'contact', label: 'Contact', to: null },
] as const;
