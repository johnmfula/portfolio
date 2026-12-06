# John Mfula — Software Engineer Portfolio

Modern, high-performance static portfolio built with **React 19**, **Vite 6**, **TypeScript**, **Tailwind CSS 4**, **Framer Motion**, and **Lucide React**, engineered specifically for **GitHub Pages** static hosting (supporting both repository subpaths and custom domains).

## Architecture & Highlights

- **100% Static Architecture**: No backend server, SSR, or database required. Builds cleanly to a self-contained `dist/` directory.
- **GitHub Pages Ready**:
  - Uses relative Vite asset base (`./`) by default (overridable via `VITE_BASE_PATH`) so all CSS, JS, images, and favicons load cleanly under `https://<username>.github.io/<repo>/` and custom domains like `https://johnmfula.com/`.
  - Uses React Router `HashRouter` (`#/projects/...`, `#/services/...`) so route refreshes and deep links never return GitHub Pages 404 errors.
- **Code Splitting & Performance**: Lazy-loaded detail routes, Vite manual vendor chunking (`react-vendor`, `motion`, `icons`), explicit image dimensions for zero CLS, and native lazy image loading.
- **SEO & Accessibility**:
  - Static Open Graph, Twitter Card, canonical URL, favicon set, `robots.txt`, `sitemap.xml`, `site.webmanifest`, and Schema.org `Person` JSON-LD in `index.html`.
  - Dynamic per-route document `<title>` and `<meta name="description">`.
  - Keyboard navigation, skip-to-content link, visible focus states, WCAG-compliant dark contrast, and full `prefers-reduced-motion` support.
- **Static-Compatible Project Inquiry Form**:
  - Works out of the box on static hosting by validating input and launching a pre-filled `mailto:` draft (plus one-click clipboard copy for email, phone, and formatted project briefs).
  - Optionally supports direct AJAX submission to a static form provider (such as Formspree or Web3Forms) by setting `VITE_CONTACT_FORM_ENDPOINT`.

## Project Structure

```text
├── .github/workflows/deploy.yml  # Automated GitHub Pages CI/CD
├── public/                       # Static root assets (favicons, robots.txt, sitemap.xml)
├── src/
│   ├── assets/images/            # Portfolio photography & project screenshots
│   ├── components/
│   │   ├── common/               # BrandMark, LightboxModal, ScrollToTop
│   │   ├── layout/               # Navbar, Footer, Layout
│   │   ├── sections/             # Hero, About, Skills, Experience, Projects, Services, Contact
│   │   └── ui/                   # Badge, Reveal, SectionHeader
│   ├── data/portfolioData.ts     # Single source of truth for all site content
│   ├── hooks/                    # useActiveSection, useDocumentMeta
│   ├── pages/                    # HomePage, ProjectDetailPage, ServiceDetailPage, NotFoundPage
│   ├── styles/index.css          # Tailwind v4 theme tokens & base styles
│   ├── utils/scroll.ts           # Smooth section scrolling helper
│   ├── App.tsx
│   └── main.tsx
├── index.html                    # Static HTML entry with full SEO & JSON-LD metadata
├── package.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

- **Node.js** 20+ (tested on Node 22 / 24)
- **npm** 10+

### Installation

```bash
npm install
```

### Local Development

```bash
npm run dev
```

### Type-Check & Production Build

```bash
npm run build
```

This runs TypeScript type-checking (`tsc -b`) followed by `vite build`, producing the static site inside `dist/`.

### Preview Production Build Locally

```bash
npm run preview
```

To verify repository subpath hosting locally (e.g. `/portfolio/`):

```bash
npm run preview:subpath
```

## Deploying to GitHub Pages

1. Push your changes to the `master` (or `main`) branch.
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The workflow at `.github/workflows/deploy.yml` automatically installs dependencies, builds `dist/`, and deploys to GitHub Pages.

### Hosting Modes Supported

- **Repository Subpath** (`https://<username>.github.io/<repo>/`): Works out of the box with the default relative base path (`./`). You may also explicitly set a GitHub Actions Repository Variable `VITE_BASE_PATH` to `/<repo>/`.
- **Custom Domain** (`https://johnmfula.com/`): Works out of the box with `./`, or set `VITE_BASE_PATH` to `/` and configure your custom domain in **Settings → Pages** (and add a `public/CNAME` file containing your domain if managed via Git).

### Contact Form Email Gateway

The contact form sends JSON POST requests directly from the static site to the configured email gateway (`https://email-gateway.rains.toolzm.com/api/send/otp/mail`), delivering client inquiries to `mfulajohn360@gmail.com` with payload fields `subject`, `from`, `to`, `senders_name`, and `body`.

To override the gateway URL without editing code, set `VITE_CONTACT_FORM_ENDPOINT` in `.env.local` or as a GitHub Actions Repository Variable.
