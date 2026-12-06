import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Code2,
  GraduationCap,
  Megaphone,
  Smartphone,
  Webhook,
} from 'lucide-react';
import { SERVICES_LIST } from '@/data/portfolioData';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/ui/Reveal';
import { scrollToSection } from '@/utils/scroll';

const serviceIconMap = {
  code: Code2,
  smartphone: Smartphone,
  webhook: Webhook,
  megaphone: Megaphone,
  graduation: GraduationCap,
};

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Services"
          title="End-to-End Software Engineering Services"
          description="From architecture and software design through development, integration, deployment, and ongoing support—focused on performance, scalability, and measurable business outcomes."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES_LIST.map((service, idx) => {
            const Icon = serviceIconMap[service.icon];
            const isFeaturedWide = idx === 0;
            return (
              <Reveal
                key={service.slug}
                delay={0.05 * idx}
                className={isFeaturedWide ? 'md:col-span-2 lg:col-span-2' : ''}
              >
                <article className="glass-panel glass-panel-hover flex h-full flex-col rounded-2xl p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs text-ink-muted">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-ink">
                    <Link
                      to={`/services/${service.slug}`}
                      className="transition hover:text-accent"
                    >
                      {service.title}
                    </Link>
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-secondary">
                    {service.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {service.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-ink-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition hover:text-emerald-300"
                    >
                      Explore Service
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => scrollToSection('contact')}
                      className="text-xs font-medium text-ink-muted transition hover:text-ink"
                    >
                      Request Quote
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
