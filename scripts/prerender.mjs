import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = 'https://johnmfula.com';
const DIST_DIR = path.resolve('dist');
const ARTICLES_DIR = path.resolve('src/content/articles');
const PUBLIC_DIR = path.resolve('public');
const TODAY = '2026-12-07';

const CATEGORIES = [
  {
    slug: 'business-systems',
    name: 'Business Systems & ERP',
    seoTitle: 'Business Systems & ERP Insights | Engineering Insights',
    metaDescription:
      'Practical guides on ERP software, custom vs ready-made business management systems, and operational digitisation for growing organisations in Zambia and beyond.',
    intro:
      'Clear, practical guidance for business owners, operations managers, and executives evaluating Enterprise Resource Planning (ERP) and integrated business management software.',
  },
  {
    slug: 'business-automation',
    name: 'Business Automation',
    seoTitle: 'Business Process & Workflow Automation Guides | Engineering Insights',
    metaDescription:
      'Learn how to automate repetitive business operations, HR and payroll administration, and multi-stage approval workflows to improve productivity and accountability.',
    intro:
      'Discover which operational bottlenecks deliver the highest return when digitised, from invoice generation and purchase approvals to HR, leave, and payroll workflows.',
  },
  {
    slug: 'inventory-sales-crm',
    name: 'Inventory, Sales & CRM',
    seoTitle: 'Inventory Management, CRM & Analytics Guides | Engineering Insights',
    metaDescription:
      'Actionable guides on digital inventory control, customer relationship management (CRM) pipelines, and real-time business reporting dashboards for growing companies.',
    intro:
      'Explore how retail, wholesale, and service organisations structure digital stock control, custom CRM workflows, and executive analytics dashboards.',
  },
  {
    slug: 'software-architecture',
    name: 'Software Architecture',
    seoTitle: 'Enterprise Software Architecture & Database Design | Engineering Insights',
    metaDescription:
      'In-depth engineering guides on scalable business system architecture, multi-tenant SaaS design, and relational database selection across PostgreSQL, MySQL, and SQL Server.',
    intro:
      'Architectural blueprints for engineers and technical leaders designing reliable business applications, multi-tenant SaaS platforms, and enterprise relational databases.',
  },
  {
    slug: 'tutorials',
    name: 'Technical Tutorials',
    seoTitle: 'Backend Engineering Tutorials (Laravel, Django, Elixir) | Engineering Insights',
    metaDescription:
      'Hands-on backend engineering tutorials with verified code examples for building REST APIs in Laravel, business modules in Django, and concurrent systems in Elixir Phoenix.',
    intro:
      'Practical, code-first engineering walkthroughs grounded in official documentation for Laravel, Django, Django REST Framework, Elixir, and Phoenix.',
  },
];

const SERVICES = [
  {
    slug: 'business-software-automation',
    title: 'Custom Business Software & Automation',
    description:
      'Custom ERP systems, inventory & sales management, HR & payroll automation, CRM platforms, workflow automation, and executive reporting tailored for growing organisations in Zambia and internationally.',
  },
  {
    slug: 'web-development',
    title: 'Web Development',
    description:
      'Custom full-stack web applications built with React, Next.js, Elixir Phoenix, PHP Laravel, and Python Django with clean database architecture and technical SEO.',
  },
  {
    slug: 'mobile-development',
    title: 'Mobile Development',
    description:
      'Cross-platform Android and iOS mobile applications engineered with Flutter and React Native for speed, usability, and secure API connectivity.',
  },
  {
    slug: 'api-development-integration',
    title: 'API Development & Integration',
    description:
      'Secure RESTful APIs, payment gateway integrations, automated POS settlement, NFS switch integrations, mobile money rails, and core banking connectors.',
  },
  {
    slug: 'digital-seo-marketing',
    title: 'Digital & SEO Marketing',
    description:
      'Technical SEO audits, structured JSON-LD data, Core Web Vitals optimization, and analytics instrumentation for sustainable organic visibility.',
  },
  {
    slug: 'academic-project-assistance',
    title: 'Academic Project Assistance',
    description:
      'Structured software engineering mentorship, debugging assistance, and step-by-step project guidance for Computer Science and IT students.',
  },
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeXml(str) {
  return escapeHtml(str).replace(/'/g, '&apos;');
}

function parseArticle(raw) {
  const match = /^---json\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(raw.trimStart());
  if (!match) {
    throw new Error('Missing ---json frontmatter block');
  }
  const data = JSON.parse(match[1]);
  const body = match[2].trim();
  return { ...data, url: `/insights/${data.categorySlug}/${data.slug}/`, body };
}

function inlineMdToHtml(text) {
  let html = escapeHtml(text);
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  return html;
}

function markdownToStaticHtml(md) {
  const cleanedMd = md.replace(/<!--[\s\S]*?-->/g, '');
  const lines = cleanedMd.split(/\r?\n/);
  const out = [];
  let i = 0;

  while (i < lines.length) {
    const trimmed = lines[i].trim();
    if (!trimmed) {
      i++;
      continue;
    }

    if (trimmed.startsWith('```')) {
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      i++;
      out.push(`<pre><code>${escapeHtml(codeLines.join('\n'))}</code></pre>`);
      continue;
    }

    if (/^:::diagram\s+/.test(trimmed)) {
      i++;
      continue;
    }

    const h2 = /^##\s+(.+)$/.exec(trimmed);
    if (h2) {
      out.push(`<h2>${inlineMdToHtml(h2[1])}</h2>`);
      i++;
      continue;
    }

    const h3 = /^###\s+(.+)$/.exec(trimmed);
    if (h3) {
      out.push(`<h3>${inlineMdToHtml(h3[1])}</h3>`);
      i++;
      continue;
    }

    if (trimmed.startsWith('>')) {
      const q = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        q.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      out.push(`<blockquote>${inlineMdToHtml(q.join(' '))}</blockquote>`);
      continue;
    }

    if (
      trimmed.startsWith('|') &&
      i + 1 < lines.length &&
      /^\|?[\s:-]+\|/.test(lines[i + 1].trim())
    ) {
      const parseRow = (l) =>
        l
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((c) => c.trim());
      const headers = parseRow(trimmed);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(parseRow(lines[i]));
        i++;
      }
      out.push(
        `<table><thead><tr>${headers
          .map((h) => `<th>${inlineMdToHtml(h)}</th>`)
          .join('')}</tr></thead><tbody>${rows
          .map(
            (r) => `<tr>${r.map((c) => `<td>${inlineMdToHtml(c)}</td>`).join('')}</tr>`
          )
          .join('')}</tbody></table>`
      );
      continue;
    }

    if (/^[-*]\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ''));
        i++;
      }
      out.push(`<ul>${items.map((it) => `<li>${inlineMdToHtml(it)}</li>`).join('')}</ul>`);
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i++;
      }
      out.push(`<ol>${items.map((it) => `<li>${inlineMdToHtml(it)}</li>`).join('')}</ol>`);
      continue;
    }

    const para = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !/^(#{2,3}\s+|```|:::diagram|>|\||[-*]\s+|\d+\.\s+|---+$)/.test(lines[i].trim())
    ) {
      para.push(lines[i].trim());
      i++;
    }
    if (para.length) {
      out.push(`<p>${inlineMdToHtml(para.join(' '))}</p>`);
    } else {
      i++;
    }
  }

  return out.join('\n');
}

function buildHtmlPage(baseHtml, config) {
  let html = baseHtml;

  const fullCanonical = `${SITE_URL}${config.routePath}`;
  const ogImageUrl = config.ogImage ? `${SITE_URL}${config.ogImage}` : `${SITE_URL}/og-image.jpg`;
  const ogWidth = config.ogWidth ?? (config.ogImage ? 1200 : 1024);
  const ogHeight = config.ogHeight ?? (config.ogImage ? 630 : 1024);
  const ogType = config.ogType ?? 'website';
  const imageAlt = config.imageAlt ?? config.title;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(config.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${escapeHtml(config.description)}" />`
  );
  if (config.keywords) {
    html = html.replace(
      /<meta\s+name="keywords"[\s\S]*?\/>/,
      `<meta name="keywords" content="${escapeHtml(config.keywords)}" />`
    );
  }
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${escapeHtml(fullCanonical)}" />`
  );

  // Open Graph & Twitter tags
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:type" content="${ogType}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${escapeHtml(fullCanonical)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/,
    `<meta property="og:title" content="${escapeHtml(config.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${escapeHtml(config.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image" content="${escapeHtml(ogImageUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image:secure_url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image:secure_url" content="${escapeHtml(ogImageUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image:width"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image:width" content="${ogWidth}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image:height"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image:height" content="${ogHeight}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image:alt" content="${escapeHtml(imageAlt)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/,
    `<meta name="twitter:title" content="${escapeHtml(config.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${escapeHtml(config.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:image:alt" content="${escapeHtml(imageAlt)}" />`
  );

  // Inject optional article Open Graph timestamps
  if (config.articleMeta) {
    const extraMeta = [
      `<meta property="article:published_time" content="${escapeHtml(config.articleMeta.publishedAt)}" />`,
      `<meta property="article:modified_time" content="${escapeHtml(config.articleMeta.updatedAt)}" />`,
      `<meta property="article:author" content="John Mfula" />`,
      `<meta property="article:section" content="${escapeHtml(config.articleMeta.section)}" />`,
    ].join('\n  ');
    html = html.replace('</head>', `  ${extraMeta}\n</head>`);
  }

  // Replace JSON-LD block with route-specific structured data
  const jsonLdStr = JSON.stringify(config.jsonLd, null, 2);
  html = html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">\n${jsonLdStr}\n  </script>`
  );

  // Replace <noscript> body with full route-specific static HTML content for crawlers
  html = html.replace(
    /<noscript>[\s\S]*?<\/noscript>/,
    `<noscript>\n    <main style="max-width:860px;margin:48px auto;padding:0 20px;font-family:system-ui,sans-serif;line-height:1.7;color:#0f172a;background:#ffffff;">\n${config.staticBodyHtml}\n    </main>\n  </noscript>`
  );

  return html;
}

function writeRouteHtml(routePath, html) {
  const clean = routePath.replace(/^\/+|\/+$/g, '');
  const targetDir = clean ? path.join(DIST_DIR, clean) : DIST_DIR;
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
}

// 1. Load base built HTML and all 15 articles
const baseHtml = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');
const articles = fs
  .readdirSync(ARTICLES_DIR)
  .filter((f) => f.endsWith('.md'))
  .sort()
  .map((file) => parseArticle(fs.readFileSync(path.join(ARTICLES_DIR, file), 'utf8')))
  .sort((a, b) => a.id - b.id);

const personRef = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: 'John Mfula',
  url: `${SITE_URL}/author/john-mfula/`,
  sameAs: [
    'https://www.linkedin.com/in/johnmfula360',
    'https://github.com/johnmfula',
    'https://www.credly.com/users/john-mfula',
  ],
};

let prerenderedCount = 0;

// 2. Prerender /insights/ hub
{
  const html = buildHtmlPage(baseHtml, {
    routePath: '/insights/',
    title: 'Engineering Insights by John Mfula | Business Software & Architecture',
    description:
      'Explore practical insights into business management systems, enterprise software, software engineering, automation, system architecture and modern technology solutions.',
    keywords:
      'Engineering Insights, ERP software Zambia, business process automation, inventory management software, CRM, software architecture, Laravel, Django, Elixir Phoenix',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Blog',
          '@id': `${SITE_URL}/insights/#blog`,
          url: `${SITE_URL}/insights/`,
          name: 'Engineering Insights',
          description:
            'Practical Software Engineering, Business Technology & Digital Innovation by John Mfula.',
          inLanguage: 'en',
          author: personRef,
          publisher: personRef,
          blogPost: articles.map((a) => ({
            '@type': 'BlogPosting',
            headline: a.title,
            url: `${SITE_URL}${a.url}`,
            datePublished: a.publishedAt,
            dateModified: a.updatedAt,
          })),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Engineering Insights', item: `${SITE_URL}/insights/` },
          ],
        },
      ],
    },
    staticBodyHtml: `<h1>Engineering Insights — By John Mfula</h1>
<p>Practical Software Engineering, Business Technology &amp; Digital Innovation.</p>
<h2>Categories</h2>
<ul>${CATEGORIES.map((c) => `<li><a href="/insights/${c.slug}/">${escapeHtml(c.name)}</a> — ${escapeHtml(c.metaDescription)}</li>`).join('')}</ul>
<h2>Published Articles (${articles.length})</h2>
<ul>${articles.map((a) => `<li><a href="${a.url}">${escapeHtml(a.title)}</a> — ${escapeHtml(a.excerpt)}</li>`).join('')}</ul>`,
  });
  writeRouteHtml('/insights/', html);
  prerenderedCount++;
}

// 3. Prerender all 5 category pages
for (const cat of CATEGORIES) {
  const catArticles = articles.filter((a) => a.categorySlug === cat.slug);
  const routePath = `/insights/${cat.slug}/`;
  const html = buildHtmlPage(baseHtml, {
    routePath,
    title: cat.seoTitle,
    description: cat.metaDescription,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': `${SITE_URL}${routePath}#webpage`,
          url: `${SITE_URL}${routePath}`,
          name: cat.name,
          description: cat.metaDescription,
          inLanguage: 'en',
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Engineering Insights', item: `${SITE_URL}/insights/` },
            { '@type': 'ListItem', position: 3, name: cat.name, item: `${SITE_URL}${routePath}` },
          ],
        },
      ],
    },
    staticBodyHtml: `<nav><a href="/">Home</a> / <a href="/insights/">Engineering Insights</a> / ${escapeHtml(cat.name)}</nav>
<h1>${escapeHtml(cat.name)}</h1>
<p>${escapeHtml(cat.intro)}</p>
<ul>${catArticles.map((a) => `<li><a href="${a.url}">${escapeHtml(a.title)}</a> — ${escapeHtml(a.excerpt)}</li>`).join('')}</ul>`,
    // Temporarily disabled commercial consultation link in category staticBodyHtml:
    // <p><a href="/consultation/">Request a Software Consultation</a></p>
  });
  writeRouteHtml(routePath, html);
  prerenderedCount++;
}

// 4. Prerender all 15 individual articles with full static HTML + BlogPosting + BreadcrumbList + FAQPage JSON-LD
for (const article of articles) {
  const cat = CATEGORIES.find((c) => c.slug === article.categorySlug);
  const fullUrl = `${SITE_URL}${article.url}`;
  const graph = [
    {
      '@type': 'BlogPosting',
      '@id': `${fullUrl}#article`,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': fullUrl,
      },
      headline: article.title,
      description: article.metaDescription,
      image: [`${SITE_URL}${article.ogImage}`],
      author: personRef,
      publisher: personRef,
      datePublished: article.publishedAt,
      dateModified: article.updatedAt,
      articleSection: cat?.name ?? article.categorySlug,
      keywords: [article.primaryKeyword, ...article.secondaryKeywords].join(', '),
      inLanguage: 'en',
      isPartOf: {
        '@type': 'Blog',
        '@id': `${SITE_URL}/insights/#blog`,
        name: 'Engineering Insights',
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Engineering Insights', item: `${SITE_URL}/insights/` },
        {
          '@type': 'ListItem',
          position: 3,
          name: cat?.name ?? article.categorySlug,
          item: `${SITE_URL}/insights/${article.categorySlug}/`,
        },
        { '@type': 'ListItem', position: 4, name: article.title, item: fullUrl },
      ],
    },
  ];

  if (Array.isArray(article.faqs) && article.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: article.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  const faqHtml =
    article.faqs && article.faqs.length
      ? `<h2>Frequently Asked Questions</h2>${article.faqs
          .map((f) => `<h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p>`)
          .join('\n')}`
      : '';

  const html = buildHtmlPage(baseHtml, {
    routePath: article.url,
    title: `${article.seoTitle} | Engineering Insights`,
    description: article.metaDescription,
    keywords: [article.primaryKeyword, ...article.secondaryKeywords].join(', '),
    ogType: 'article',
    ogImage: article.ogImage,
    ogWidth: 1200,
    ogHeight: 630,
    imageAlt: article.imageAlt,
    articleMeta: {
      publishedAt: article.publishedAt,
      updatedAt: article.updatedAt,
      section: cat?.name ?? article.categorySlug,
    },
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': graph,
    },
    staticBodyHtml: `<nav><a href="/">Home</a> / <a href="/insights/">Engineering Insights</a> / <a href="/insights/${article.categorySlug}/">${escapeHtml(cat?.name ?? article.categorySlug)}</a></nav>
<article>
<h1>${escapeHtml(article.title)}</h1>
<p><strong>By <a href="/author/john-mfula/">${escapeHtml(article.author)}</a></strong> · Published ${escapeHtml(article.publishedAt)} · Updated ${escapeHtml(article.updatedAt)} · ${escapeHtml(article.readingTime)}</p>
<p>${escapeHtml(article.excerpt)}</p>
<img src="${escapeHtml(article.featuredImage)}" alt="${escapeHtml(article.imageAlt)}" width="1200" height="630" />
${markdownToStaticHtml(article.body)}
${faqHtml}
</article>`,
    // Temporarily disabled commercial consultation CTA link in article staticBodyHtml:
    // <p><a href="/consultation/">${escapeHtml(article.ctaHeadline)}</a></p>
  });

  writeRouteHtml(article.url, html);
  prerenderedCount++;
}

// 5. Prerender all 6 Service pages — temporarily disabled commercial routes
/*
for (const svc of SERVICES) {
  const routePath = `/services/${svc.slug}/`;
  const html = buildHtmlPage(baseHtml, {
    routePath,
    title: `${svc.title} — Services | John Mfula`,
    description: svc.description,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: svc.title,
          description: svc.description,
          url: `${SITE_URL}${routePath}`,
          provider: personRef,
          areaServed: ['Lusaka', 'Zambia', 'Worldwide'],
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: svc.title, item: `${SITE_URL}${routePath}` },
          ],
        },
      ],
    },
    staticBodyHtml: `<h1>${escapeHtml(svc.title)}</h1>
<p>${escapeHtml(svc.description)}</p>
<p><a href="/consultation/">Request a Software Consultation</a> | <a href="/insights/">Read Engineering Insights</a></p>`,
  });
  writeRouteHtml(routePath, html);
  prerenderedCount++;
}
*/

// 6. Prerender /author/john-mfula/, /privacy-policy/ (/consultation/ temporarily disabled)
{
  /* Temporarily disabled commercial consultation route:
  const consultHtml = buildHtmlPage(baseHtml, {
    routePath: '/consultation/',
    title: 'Request a Software Consultation & Project Planner | John Mfula',
    description:
      'Request a custom business software consultation, generate a structured project requirements brief, estimate technical complexity, or download our Business Software Planning Checklist.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ContactPage',
          url: `${SITE_URL}/consultation/`,
          name: 'Request a Software Consultation — John Mfula',
          description:
            'Software development consultation form, project brief generator, complexity estimator, and downloadable planning checklist.',
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Consultation', item: `${SITE_URL}/consultation/` },
          ],
        },
      ],
    },
    staticBodyHtml: `<h1>Plan &amp; Scope Your Custom Business Software Project</h1>
<p>Request a software development consultation with John Mfula for Custom ERP, Inventory Management, HR &amp; Payroll Automation, CRM, or API Integration.</p>
<p>Email: <a href="mailto:mfulajohn360@gmail.com">mfulajohn360@gmail.com</a> | WhatsApp: +260764209396</p>
<p><a href="/resources/business-software-planning-checklist.html">Download Business Software Planning Checklist</a></p>`,
  });
  writeRouteHtml('/consultation/', consultHtml);
  prerenderedCount++;
  */

  const authorHtml = buildHtmlPage(baseHtml, {
    routePath: '/author/john-mfula/',
    title: 'John Mfula — Author & Software Engineer | Engineering Insights',
    // Original: 'John Mfula is a Software Engineer and Technology Consultant specialising in custom software development, fintech integrations, enterprise applications and business process automation.',
    description:
      'John Mfula is a Full Stack Software Engineer specialising in custom software development, fintech integrations, enterprise applications and business process automation.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ProfilePage',
          url: `${SITE_URL}/author/john-mfula/`,
          name: 'John Mfula — Author Profile',
          mainEntity: personRef,
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Engineering Insights', item: `${SITE_URL}/insights/` },
            { '@type': 'ListItem', position: 3, name: 'John Mfula', item: `${SITE_URL}/author/john-mfula/` },
          ],
        },
      ],
    },
    // Original h1: <h1>John Mfula — Software Engineer &amp; Technology Consultant</h1>
    staticBodyHtml: `<h1>John Mfula — Full Stack Software Engineer</h1>
<p>John Mfula specialises in custom software development, fintech integrations, enterprise applications, and business process automation.</p>
<h2>Published Articles</h2>
<ul>${articles.map((a) => `<li><a href="${a.url}">${escapeHtml(a.title)}</a></li>`).join('')}</ul>`,
  });
  writeRouteHtml('/author/john-mfula/', authorHtml);
  prerenderedCount++;

  const privacyHtml = buildHtmlPage(baseHtml, {
    routePath: '/privacy-policy/',
    title: 'Privacy Policy | John Mfula — Engineering Insights',
    // Original: 'How johnmfula.com and Engineering Insights handle contact enquiries, consultation requests, newsletter subscriptions, and basic website analytics.',
    description:
      'How johnmfula.com and Engineering Insights handle contact enquiries, newsletter subscriptions, and basic website analytics.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      url: `${SITE_URL}/privacy-policy/`,
      name: 'Privacy Policy — John Mfula',
    },
    // Original staticBodyHtml mentioned consultation forms
    staticBodyHtml: `<h1>Privacy Policy</h1><p>Information submitted via contact or newsletter forms on johnmfula.com is used solely to respond to your message or deliver Engineering Insights updates. Contact mfulajohn360@gmail.com to opt out or request removal.</p>`,
  });
  writeRouteHtml('/privacy-policy/', privacyHtml);
  prerenderedCount++;
}

// 7. Generate clean non-fragment XML Sitemap (with image sitemap tags for articles + portrait)
const sitemapEntries = [
  {
    loc: `${SITE_URL}/`,
    lastmod: TODAY,
    changefreq: 'weekly',
    priority: '1.0',
    image: {
      loc: `${SITE_URL}/og-image.jpg`,
      title: 'John Mfula — Full Stack Software Engineer',
      // Original caption: 'John Mfula, Software Engineer and Technology Consultant in Lusaka, Zambia',
      caption: 'John Mfula, Full Stack Software Engineer in Lusaka, Zambia',
    },
  },
  { loc: `${SITE_URL}/insights/`, lastmod: TODAY, changefreq: 'weekly', priority: '0.95' },
  // Temporarily disabled commercial consultation & service sitemap URLs:
  // { loc: `${SITE_URL}/consultation/`, lastmod: TODAY, changefreq: 'monthly', priority: '0.9' },
  { loc: `${SITE_URL}/author/john-mfula/`, lastmod: TODAY, changefreq: 'monthly', priority: '0.8' },
  ...CATEGORIES.map((c) => ({
    loc: `${SITE_URL}/insights/${c.slug}/`,
    lastmod: TODAY,
    changefreq: 'weekly',
    priority: '0.85',
  })),
  // ...SERVICES.map((s) => ({
  //   loc: `${SITE_URL}/services/${s.slug}/`,
  //   lastmod: TODAY,
  //   changefreq: 'monthly',
  //   priority: s.slug === 'business-software-automation' ? '0.95' : '0.8',
  // })),
  ...articles.map((a) => ({
    loc: `${SITE_URL}${a.url}`,
    lastmod: a.updatedAt,
    changefreq: 'monthly',
    priority: '0.85',
    image: {
      loc: `${SITE_URL}${a.ogImage}`,
      title: a.title,
      caption: a.imageAlt,
    },
  })),
  { loc: `${SITE_URL}/privacy-policy/`, lastmod: TODAY, changefreq: 'yearly', priority: '0.3' },
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
>
${sitemapEntries
  .map((entry) => {
    const imgBlock = entry.image
      ? `\n    <image:image>\n      <image:loc>${escapeXml(entry.image.loc)}</image:loc>\n      <image:title>${escapeXml(entry.image.title)}</image:title>\n      <image:caption>${escapeXml(entry.image.caption)}</image:caption>\n    </image:image>`
      : '';
    return `  <url>\n    <loc>${escapeXml(entry.loc)}</loc>\n    <lastmod>${escapeXml(entry.lastmod)}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>${imgBlock}\n  </url>`;
  })
  .join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf8');

console.log(
  `Prerender complete: generated ${prerenderedCount} static route HTML files and sitemap.xml with ${sitemapEntries.length} clean canonical URLs.`
);
