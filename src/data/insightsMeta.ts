export interface InsightCategory {
  slug:
    | 'business-systems'
    | 'business-automation'
    | 'inventory-sales-crm'
    | 'software-architecture'
    | 'tutorials';
  name: string;
  shortName: string;
  seoTitle: string;
  metaDescription: string;
  headline: string;
  intro: string;
  audience: 'business' | 'technical';
  relatedServiceSlug: string;
  relatedServiceLabel: string;
  accentColor: string;
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ArticleFrontmatter {
  id: number;
  title: string;
  seoTitle: string;
  slug: string;
  categorySlug: InsightCategory['slug'];
  metaDescription: string;
  excerpt: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  tags: string[];
  author: string;
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  featuredImage: string;
  ogImage: string;
  imageAlt: string;
  imageCaption: string;
  featured?: boolean;
  popular?: boolean;
  ctaHeadline: string;
  ctaDescription: string;
  ctaServiceSlug: string;
  ctaButtonLabel: string;
  whatsappMessage: string;
  relatedSlugs: string[];
  faqs: ArticleFaq[];
}

export interface ArticleRecord extends ArticleFrontmatter {
  url: string;
  body: string;
  wordCount: number;
}

export const PUBLICATION_META = {
  name: 'Engineering Insights',
  authorLine: 'By John Mfula',
  tagline: 'Practical Software Engineering, Business Technology & Digital Innovation.',
  description:
    'Explore practical insights into business management systems, enterprise software, software engineering, automation, system architecture and modern technology solutions.',
  basePath: '/insights/',
  siteUrl: 'https://johnmfula.com',
};

export const AUTHOR_PROFILE = {
  name: 'John Mfula',
  slug: 'john-mfula',
  url: '/author/john-mfula/',
  // Original commercial designation & bio:
  // designation: 'Software Engineer | Technology Consultant',
  // location: 'Lusaka, Zambia',
  // bio: 'John Mfula is a Software Engineer and Technology Consultant specialising in custom software development, fintech integrations, enterprise applications and business process automation. He works with modern technologies to design and develop scalable digital solutions that help organisations improve their operations and solve practical business challenges.',
  designation: 'Full Stack Software Engineer',
  location: 'Lusaka, Zambia',
  bio: 'John Mfula is a Full Stack Software Engineer specialising in custom software development, fintech integrations, enterprise applications and business process automation. He works with modern technologies to design and develop scalable digital solutions that help organisations improve their operations and solve practical business challenges.',
  extendedBio: [
    'With more than six years of hands-on engineering experience spanning core banking integrations, payment infrastructure, automated POS settlement, and custom full-stack web and mobile platforms, John bridges the gap between executive business requirements and dependable software architecture.',
    'Through Engineering Insights, he publishes practical guides for business leaders evaluating ERP, inventory, CRM, HR, and workflow automation systems alongside in-depth architecture patterns and code tutorials for backend engineers working with Laravel, Django, Elixir Phoenix, and relational databases.',
  ],
};

export const INSIGHT_CATEGORIES: InsightCategory[] = [
  {
    slug: 'business-systems',
    name: 'Business Systems & ERP',
    shortName: 'Business Systems & ERP',
    seoTitle: 'Business Systems & ERP Insights | Engineering Insights',
    metaDescription:
      'Practical guides on ERP software, custom vs ready-made business management systems, and operational digitisation for growing organisations in Zambia and beyond.',
    headline: 'Integrated Business Systems & ERP Strategy',
    intro:
      'Clear, practical guidance for business owners, operations managers, and executives evaluating Enterprise Resource Planning (ERP) and integrated business management software. Learn how to move beyond disconnected spreadsheets toward unified finance, inventory, sales, and HR operations.',
    audience: 'business',
    relatedServiceSlug: 'business-software-automation',
    relatedServiceLabel: 'Custom Business Software & Automation',
    accentColor: '#2563eb',
  },
  {
    slug: 'business-automation',
    name: 'Business Automation',
    shortName: 'Business Automation',
    seoTitle: 'Business Process & Workflow Automation Guides | Engineering Insights',
    metaDescription:
      'Learn how to automate repetitive business operations, HR and payroll administration, and multi-stage approval workflows to improve productivity and accountability.',
    headline: 'Business Process, HR & Workflow Automation',
    intro:
      'Discover which operational bottlenecks deliver the highest return when digitised. From automated invoice generation and purchase approvals to structured HR, leave, and payroll workflows, these guides walk through practical implementation steps and governance considerations.',
    audience: 'business',
    relatedServiceSlug: 'business-software-automation',
    relatedServiceLabel: 'Custom Business Software & Automation',
    accentColor: '#059669',
  },
  {
    slug: 'inventory-sales-crm',
    name: 'Inventory, Sales & CRM',
    shortName: 'Inventory, Sales & CRM',
    seoTitle: 'Inventory Management, CRM & Analytics Guides | Engineering Insights',
    metaDescription:
      'Actionable guides on digital inventory control, customer relationship management (CRM) pipelines, and real-time business reporting dashboards for growing companies.',
    headline: 'Inventory Control, Sales Pipelines & Real-Time Reporting',
    intro:
      'Revenue and cash flow depend on accurate stock visibility, disciplined customer follow-up, and timely management reporting. Explore how retail, wholesale, and service organisations structure digital stock control, custom CRM workflows, and executive analytics dashboards.',
    audience: 'business',
    relatedServiceSlug: 'business-software-automation',
    relatedServiceLabel: 'Custom Business Software & Automation',
    accentColor: '#0284c7',
  },
  {
    slug: 'software-architecture',
    name: 'Software Architecture',
    shortName: 'Software Architecture',
    seoTitle: 'Enterprise Software Architecture & Database Design | Engineering Insights',
    metaDescription:
      'In-depth engineering guides on scalable business system architecture, multi-tenant SaaS design, and relational database selection across PostgreSQL, MySQL, and SQL Server.',
    headline: 'Enterprise Software Architecture & Data Engineering',
    intro:
      'Architectural blueprints for engineers and technical leaders designing reliable business applications. Covering layered modular design, multi-tenant SaaS isolation models, role-based access control, audit trails, and enterprise relational database engineering.',
    audience: 'technical',
    relatedServiceSlug: 'api-development-integration',
    relatedServiceLabel: 'API Development & System Integration',
    accentColor: '#4f46e5',
  },
  {
    slug: 'tutorials',
    name: 'Technical Tutorials',
    shortName: 'Technical Tutorials',
    seoTitle: 'Backend Engineering Tutorials (Laravel, Django, Elixir) | Engineering Insights',
    metaDescription:
      'Hands-on backend engineering tutorials with verified code examples for building REST APIs in Laravel, business modules in Django, and concurrent systems in Elixir Phoenix.',
    headline: 'Hands-On Backend Engineering Tutorials',
    intro:
      'Practical, code-first engineering walkthroughs grounded in official framework documentation. Build production-ready REST APIs with Laravel, structured business modules with Django and Django REST Framework, and fault-tolerant concurrent backends with Elixir and Phoenix.',
    audience: 'technical',
    relatedServiceSlug: 'web-development',
    relatedServiceLabel: 'Full-Stack Web Development',
    accentColor: '#0d9488',
  },
];

export function getCategoryBySlug(slug: string): InsightCategory | undefined {
  return INSIGHT_CATEGORIES.find((cat) => cat.slug === slug);
}
