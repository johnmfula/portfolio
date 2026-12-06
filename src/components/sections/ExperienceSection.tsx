import { Award, BadgeCheck, Briefcase, ExternalLink, GraduationCap } from 'lucide-react';
import {
  CERTIFICATIONS_LIST,
  EDUCATION_LIST,
  EXPERIENCE_LIST,
  SITE_META,
} from '@/data/portfolioData';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/ui/Reveal';
import { Badge } from '@/components/ui/Badge';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Resume & Credentials"
          title="Experience, Education & Certifications"
          description="Progression from Junior Software Developer to Senior Software Developer—combining formal computer science foundations, Cisco networking credentials, and enterprise production engineering."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Professional Experience Timeline */}
          <div className="lg:col-span-6">
            <Reveal>
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                  <Briefcase className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-ink">
                    Professional Experience
                  </h3>
                  <p className="text-xs text-ink-muted">
                    Delivering measurable outcomes and reliable systems
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="relative space-y-5 pl-6 before:absolute before:top-2 before:bottom-2 before:left-[9px] before:w-px before:bg-gradient-to-b before:from-accent/70 before:via-white/15 before:to-transparent">
              {EXPERIENCE_LIST.map((item, idx) => (
                <Reveal key={`${item.role}-${item.period}`} delay={0.06 * idx}>
                  <article className="glass-panel glass-panel-hover relative rounded-2xl p-6">
                    {/* Timeline Node */}
                    <span
                      className={`absolute top-7 -left-[25px] flex h-4 w-4 items-center justify-center rounded-full border-2 ${
                        item.current
                          ? 'border-accent bg-canvas shadow-[0_0_12px_rgba(34,231,161,0.7)]'
                          : 'border-white/30 bg-canvas'
                      }`}
                      aria-hidden="true"
                    >
                      {item.current && (
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      )}
                    </span>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant={item.current ? 'accent' : 'default'}>
                        {item.period}
                      </Badge>
                      <span className="text-xs font-semibold text-ink-muted">
                        {item.company}
                      </span>
                    </div>

                    <h4 className="mt-3 font-display text-lg font-bold text-ink">
                      {item.role}
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                      {item.summary}
                    </p>

                    {item.highlights && item.highlights.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {item.highlights.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Education & Professional Certifications */}
          <div className="space-y-6 lg:col-span-6">
            <Reveal>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-ink">
                      Education &amp; Certifications
                    </h3>
                    <p className="text-xs text-ink-muted">
                      Academic qualifications and networking credentials
                    </p>
                  </div>
                </div>
                <a
                  href={SITE_META.social.credly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1.5 text-xs font-semibold text-accent transition hover:bg-accent/20"
                >
                  <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Credly Badges
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </Reveal>

            {/* Formal Education */}
            {EDUCATION_LIST.map((edu) => (
              <Reveal key={edu.degree} delay={0.05}>
                <article className="glass-panel glass-panel-hover rounded-2xl border-accent/20 p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <Badge variant="accent">{edu.period}</Badge>
                      <h4 className="mt-3 font-display text-lg font-bold text-ink">
                        {edu.degree}
                      </h4>
                      <p className="mt-1 text-sm font-medium text-ink-muted">
                        {edu.institution}
                      </p>
                    </div>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                    {edu.description}
                  </p>

                  {edu.honor && (
                    <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1.5 text-xs font-semibold text-accent">
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      {edu.honor}
                    </div>
                  )}
                </article>
              </Reveal>
            ))}

            {/* Certifications */}
            <div className="space-y-4">
              {CERTIFICATIONS_LIST.map((cert, idx) => (
                <Reveal key={cert.name} delay={0.08 + idx * 0.05}>
                  <article className="glass-panel glass-panel-hover rounded-2xl p-6">
                    <div className="flex items-start gap-3.5">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-accent">
                        <BadgeCheck className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs font-medium text-accent">
                            {cert.provider} • {cert.year}
                          </span>
                        </div>
                        <h4 className="mt-1.5 font-display text-base font-bold text-ink">
                          {cert.name}
                        </h4>
                        <p className="mt-0.5 text-xs text-ink-muted">
                          {cert.institution}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                          {cert.description}
                        </p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
