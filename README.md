# John Mfula — Portfolio & Engineering Insights Publication

Production-ready static portfolio, **Engineering Insights** software engineering publication (15 full-length guides & tutorials), and client acquisition platform built with **React 19**, **Vite 6**, **TypeScript**, **Tailwind CSS 4**, **Framer Motion**, and **Lucide React** for **GitHub Pages** (`https://johnmfula.com/`).

## Key Capabilities

- **Engineering Insights Publication (`/insights/`)**:
  - 5 dedicated SEO-optimised category hubs (`/insights/business-systems/`, `/insights/business-automation/`, `/insights/inventory-sales-crm/`, `/insights/software-architecture/`, `/insights/tutorials/`).
  - 15 complete, Markdown-managed articles (1,400–1,800 words each) with interactive Table of Contents, comparison tables, original SVG architecture/workflow diagrams, copyable code blocks, FAQs, contextual CTAs, and related article recommendations.
  - 15 unique 1200×630 featured vector illustrations + 15 matching raster 1200×630 JPEG Open Graph cards (all < 85 KB).
- **Client Acquisition & Consultation Hub (`/consultation/`)**:
  - **Software Consultation Request Form** (configurable ZMW & USD budget ranges, industry, timeline, preferred contact method).
  - **Interactive Project Requirements Brief Generator** (structured downloadable/submittable brief).
  - **Software Scope & Complexity Estimator** (indicative architecture & rollout tier without fabricated fixed quotes).
  - **Downloadable Business Software Planning Checklist** (`/resources/business-software-planning-checklist.html`).
  - Contextual **WhatsApp** actions (`+260764209396`) across articles, services, consultation, and contact sections.
- **Static Prerendering & Technical SEO**:
  - Build-time prerender engine (`scripts/prerender.mjs`) generates real static `dist/<route>/index.html` files for all **31 clean URLs** (Homepage, Insights hub, 5 Categories, 15 Articles, 6 Services, Consultation, Author Profile, Privacy Policy) with unique `<title>`, `<meta name="description">`, `<link rel="canonical">`, Open Graph/Twitter cards, valid JSON-LD (`BlogPosting`, `BreadcrumbList`, `FAQPage`, `Service`, `ProfilePage`, `Person`, `Blog`), and full crawler-readable `<noscript>` HTML.
  - Automated `sitemap.xml` generation (zero `#` fragments, includes image sitemap entries), `robots.txt`, `llms.txt`, `humans.txt`, `404.html`, and strict build-time validation (`scripts/validate-seo.mjs`) enforcing `< 1 MB` images, zero broken internal links, and zero duplicate metadata.

## Commands

```powershell
# Install dependencies
npm install

# Local development server (http://localhost:5173/)
npm run dev

# Type-check only
npm run lint

# Full production build + static prerendering + SEO & image validation
npm run build

# Preview production build locally
npm run preview
```

## How to Publish a New Article

1. Add a 1200×630 featured graphic under `public/images/insights/<slug>.svg` (or `.webp`) and a 1200×630 JPEG/PNG social card under `public/images/insights/og/<slug>.jpg` (keep strictly below 1 MB; target 100–250 KB).
2. Create a new Markdown file in `src/content/articles/`, e.g. `16-your-article-slug.md`, starting with a `---json ... ---` frontmatter block matching any existing file in `src/content/articles/`.
3. Run `npm run build` — Vite bundles the article, `scripts/prerender.mjs` generates its static HTML page and updates `sitemap.xml`, and `scripts/validate-seo.mjs` verifies image sizes, metadata uniqueness, JSON-LD validity, and internal links.
4. Commit and push to `master` to deploy automatically to GitHub Pages.

## Search Engine & Analytics Setup

1. **Google Search Console**:
   - Verify domain property `johnmfula.com` via DNS TXT record (recommended).
   - Open **Sitemaps** and submit `https://johnmfula.com/sitemap.xml`.
   - Use **URL Inspection** to verify rich metadata on `/`, `/insights/`, and key commercial articles.
2. **Bing Webmaster Tools**:
   - Import directly from Google Search Console or verify via DNS, then submit `https://johnmfula.com/sitemap.xml`.
3. **Google Analytics 4 (GA4)**:
   - Measurement ID `G-2SP0D0V6BX` is already configured in `index.html`, with custom lead & engagement events wired in `src/utils/analytics.ts` (`article_view`, `service_page_view`, `consultation_cta_click`, `whatsapp_click`, `email_click`, `project_brief_submit`, `complexity_estimate`, `checklist_download`, `newsletter_subscribe`).

## Environment Variables (Optional Overrides)

- `VITE_BASE_PATH` — Defaults to `/` for `https://johnmfula.com/`. Set to `/portfolio/` if deploying to a repository subpath (`https://johnmfula.github.io/portfolio/`).
- `VITE_CONTACT_FORM_ENDPOINT` — Defaults to `https://email-gateway.rains.toolzm.com/api/send/otp/mail`.
- `VITE_EMAIL_GATEWAY_CORS` — Set to `true` once the remote email gateway returns `Access-Control-Allow-Origin` headers.
- `VITE_NEWSLETTER_ENDPOINT` — Optional external newsletter provider webhook URL (defaults to sending verified subscription requests to `mfulajohn360@gmail.com` via the email gateway).
