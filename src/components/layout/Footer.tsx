import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BadgeCheck, Facebook, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { NAV_LINKS, SERVICES_LIST, SITE_META } from '@/data/portfolioData';
import { scrollToSection } from '@/utils/scroll';
import { BrandMark } from '@/components/common/BrandMark';

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();

  const handleSectionLink = (sectionId: string) => {
    if (location.pathname === '/') {
      scrollToSection(sectionId);
    } else {
      navigate('/', { state: { scrollTo: sectionId } });
    }
  };

  return (
    <footer className="border-t border-white/10 bg-canvas-elevated/80">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link to="/" className="inline-block rounded-lg">
              <BrandMark showRole />
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-muted">
              {SITE_META.footerTagline}
            </p>
            <div className="mt-6 flex items-center gap-3">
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
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-ink uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => handleSectionLink(link.id)}
                    className="text-ink-muted transition hover:text-accent"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-ink uppercase">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES_LIST.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-ink-muted transition hover:text-accent"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-ink uppercase">
              Direct Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-ink-muted">
              <li>
                <a
                  href={`mailto:${SITE_META.email}`}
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
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-ink-muted sm:flex-row">
          <p>
            © {currentYear} <strong className="font-medium text-ink">{SITE_META.name}</strong>. All
            rights reserved.
          </p>
          <p>Built with React, TypeScript &amp; Tailwind CSS · Designed &amp; Engineered by John Mfula</p>
        </div>
      </div>
    </footer>
  );
}
