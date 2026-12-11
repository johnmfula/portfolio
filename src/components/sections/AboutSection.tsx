import {
  // Uncomment ArrowRight and scrollToSection when restoring Collaboration CTA Strip:
  // ArrowRight,
  Database,
  Linkedin,
  Mail,
  MapPin,
  Quote,
  Search,
  Smartphone,
  Webhook,
} from 'lucide-react';
import { ABOUT_CONTENT, SITE_META } from '@/data/portfolioData';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/ui/Reveal';
// import { scrollToSection } from '@/utils/scroll';

const expertiseIconMap = {
  smartphone: Smartphone,
  database: Database,
  webhook: Webhook,
  search: Search,
};

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title={ABOUT_CONTENT.heading}
          description={ABOUT_CONTENT.subtitle}
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Profile Summary Card */}
          <Reveal className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="glass-panel overflow-hidden rounded-2xl p-6">
              <div className="overflow-hidden rounded-xl border border-white/10">
                <img
                  src={SITE_META.portrait.src}
                  alt={SITE_META.portrait.alt}
                  width={SITE_META.portrait.width}
                  height={SITE_META.portrait.height}
                  loading="lazy"
                  className="aspect-square w-full object-cover object-top"
                />
              </div>

              <div className="mt-5 space-y-3 border-t border-white/10 pt-5 text-sm">
                <div className="flex items-center justify-between text-ink-secondary">
                  <span className="inline-flex items-center gap-2 text-ink-muted">
                    <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
                    Location
                  </span>
                  <span className="font-medium text-ink">{SITE_META.location}</span>
                </div>
                {/* Temporarily disabled commercial availability row:
                <div className="flex items-center justify-between text-ink-secondary">
                  <span className="text-ink-muted">Status</span>
                  <span className="inline-flex items-center gap-2 font-medium text-accent">
                    <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                    {SITE_META.availability}
                  </span>
                </div>
                */}
                <div className="flex items-center justify-between text-ink-secondary">
                  <span className="text-ink-muted">Focus</span>
                  <span className="font-medium text-ink">Full-Stack &amp; Fintech</span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-2.5">
                <a
                  href={`mailto:${SITE_META.email}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-xs font-semibold text-ink transition hover:border-accent/40 hover:text-accent"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  Email Me
                </a>
                <a
                  href={SITE_META.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-xs font-semibold text-ink transition hover:border-accent/40 hover:text-accent"
                >
                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                  LinkedIn
                </a>
              </div>
            </div>
          </Reveal>

          {/* Story & Expertise Column */}
          <div className="space-y-10 lg:col-span-8">
            <Reveal delay={0.05}>
              <div className="space-y-4 text-base leading-relaxed text-ink-secondary">
                {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            {/* 4 Core Expertise Pillars */}
            <div className="grid gap-4 sm:grid-cols-2">
              {ABOUT_CONTENT.expertise.map((item, idx) => {
                const Icon = expertiseIconMap[item.icon];
                return (
                  <Reveal key={item.id} delay={0.05 * idx}>
                    <div className="glass-panel glass-panel-hover h-full rounded-2xl p-6">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 font-display text-lg font-bold text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            {/* Philosophy Quote */}
            <Reveal delay={0.1}>
              <blockquote className="relative overflow-hidden rounded-2xl border border-accent/20 bg-gradient-to-br from-accent/[0.07] via-canvas-elevated to-canvas-elevated p-6 sm:p-8">
                <Quote
                  className="h-8 w-8 text-accent/40"
                  aria-hidden="true"
                />
                <p className="mt-3 font-display text-lg font-medium leading-relaxed text-ink sm:text-xl">
                  “{ABOUT_CONTENT.quote}”
                </p>
              </blockquote>
            </Reveal>

            {/* Collaboration CTA Strip — temporarily disabled commercial CTA
            <Reveal delay={0.12}>
              <div className="glass-panel flex flex-col items-start justify-between gap-6 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-8">
                <div className="max-w-lg">
                  <h3 className="font-display text-xl font-bold text-ink">
                    {ABOUT_CONTENT.collaborationCta.heading}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {ABOUT_CONTENT.collaborationCta.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToSection('projects')}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-accent/40 hover:text-accent"
                  >
                    View Projects
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('contact')}
                    className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition hover:bg-emerald-300"
                  >
                    Start a Project
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </Reveal>
            */}
          </div>
        </div>
      </div>
    </section>
  );
}
