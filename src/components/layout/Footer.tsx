import { Link } from 'react-router-dom';
import {
  BadgeCheck,
  Facebook,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
// Uncomment SERVICES_LIST when restoring Services & Tools footer column:
import { /* SERVICES_LIST, */ SITE_META } from '@/data/portfolioData';
import { AUTHOR_PROFILE, INSIGHT_CATEGORIES } from '@/data/insightsMeta';
import { buildWhatsAppUrl, trackEvent } from '@/utils/analytics';
import { BrandMark } from '@/components/common/BrandMark';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(
    SITE_META.phoneHref,
    // Original commercial WhatsApp message:
    // 'Hello John, I visited johnmfula.com and would like to discuss a software project.'
    'Hello John, I visited johnmfula.com and would like to connect.'
  );

  return (
    <footer className="border-t border-white/10 bg-[#0b1220] text-ink">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column (original span when Services column is enabled: lg:col-span-4) */}
          <div className="lg:col-span-5">
            <Link to="/" className="inline-block rounded-lg">
              <BrandMark showRole />
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-muted">
              {SITE_META.footerTagline}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={SITE_META.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="John Mfula on LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-ink-secondary transition hover:border-accent/40 hover:bg-accent/10 hover:text-accent"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={SITE_META.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="John Mfula on Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-ink-secondary transition hover:border-accent/40 hover:bg-accent/10 hover:text-accent"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={SITE_META.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="John Mfula on GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-ink-secondary transition hover:border-accent/40 hover:bg-accent/10 hover:text-accent"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={SITE_META.social.credly}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="John Mfula verified badges on Credly"
                title="Credly Badges"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-ink-secondary transition hover:border-accent/40 hover:bg-accent/10 hover:text-accent"
              >
                <BadgeCheck className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { source: 'footer' })}
                aria-label="Message John Mfula on WhatsApp"
                title="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-300 transition hover:border-emerald-400 hover:bg-emerald-500/20"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Engineering Insights Column (original span when Services column is enabled: lg:col-span-3) */}
          <div className="lg:col-span-4">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-ink uppercase">
              Engineering Insights
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/insights/" className="text-ink-muted transition hover:text-accent">
                  All Articles &amp; Guides
                </Link>
              </li>
              {INSIGHT_CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/insights/${cat.slug}/`}
                    className="text-ink-muted transition hover:text-accent"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to={AUTHOR_PROFILE.url}
                  className="text-ink-muted transition hover:text-accent"
                >
                  Author: {AUTHOR_PROFILE.name}
                </Link>
              </li>
            </ul>
          </div>

          {/* Services & Tools Column — temporarily disabled commercial links
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-ink uppercase">
              Services &amp; Tools
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES_LIST.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}/`}
                    className="text-ink-muted transition hover:text-accent"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/consultation/"
                  className="font-medium text-accent transition hover:text-emerald-300"
                >
                  Consultation &amp; Briefs
                </Link>
              </li>
            </ul>
          </div>
          */}

          {/* Direct Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-ink uppercase">
              Direct Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-ink-muted">
              <li>
                <a
                  href={`mailto:${SITE_META.email}`}
                  onClick={() => trackEvent('email_click', { source: 'footer' })}
                  className="inline-flex items-center gap-2.5 transition hover:text-accent"
                >
                  <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span className="break-all">{SITE_META.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE_META.phoneHref}`}
                  className="inline-flex items-center gap-2.5 transition hover:text-accent"
                >
                  <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>{SITE_META.phoneDisplay}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{SITE_META.location}</span>
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-3 text-xs text-ink-muted">
              <Link to="/privacy-policy/" className="hover:text-accent">
                Privacy Policy
              </Link>
              {/* Temporarily disabled commercial planning checklist link:
              <span aria-hidden="true">·</span>
              <a
                href="/resources/business-software-planning-checklist.html"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent"
              >
                Planning Checklist
              </a>
              */}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-ink-muted sm:flex-row">
          <p>
            © {currentYear} <strong className="font-medium text-ink">{SITE_META.name}</strong>. All
            rights reserved.
          </p>
          <p>Engineering Insights &amp; Portfolio · Engineered by John Mfula</p>
        </div>
      </div>
    </footer>
  );
}
