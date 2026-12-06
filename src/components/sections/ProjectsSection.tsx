// Uncomment the imports below when restoring Public Live Platforms:
// import { useState } from 'react';
// import { Link } from 'react-router-dom';
import {
  // ArrowRight,
  // ExternalLink,
  // Eye,
  Landmark,
  Repeat,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import {
  ENTERPRISE_SYSTEMS,
  // LIVE_PROJECTS,
  // type ProjectItem,
} from '@/data/portfolioData';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/ui/Reveal';
import { Badge } from '@/components/ui/Badge';
// import { LightboxModal } from '@/components/common/LightboxModal';

// type FilterTab = 'all' | 'live' | 'fintech';

const systemIcons = {
  landmark: Landmark,
  repeat: Repeat,
  trending: TrendingUp,
  shield: ShieldCheck,
};

export function ProjectsSection() {
  // Uncomment when restoring Public Live Platforms & filter tabs:
  // const [activeFilter, setActiveFilter] = useState<FilterTab>('all');
  // const [previewProject, setPreviewProject] = useState<ProjectItem | null>(null);
  // const showLive = activeFilter === 'all' || activeFilter === 'live';
  // const showFintech = activeFilter === 'all' || activeFilter === 'fintech';

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative border-t border-white/[0.06] bg-canvas-elevated/40 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Selected Work"
            title="Fintech & Enterprise Systems"
            description="Proprietary financial, banking, and payment systems delivered across the enterprise sector."
            // Restore when uncommenting Public Live Platforms:
            // title="Published Platforms & Fintech Systems"
            // description="A look at live public platforms I have built alongside proprietary financial, banking, and payment systems delivered across the enterprise sector."
          />

          {/* Filter Tabs — uncomment when restoring Public Live Platforms
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex w-fit flex-wrap gap-1.5 rounded-full border border-white/10 bg-canvas/80 p-1.5"
          >
            {(
              [
                { id: 'all', label: 'All Work' },
                { id: 'live', label: 'Live Platforms' },
                { id: 'fintech', label: 'Fintech & Banking' },
              ] as const
            ).map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    active
                      ? 'bg-accent text-accent-ink shadow-sm'
                      : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          */}
        </div>

        {/* Public Live Platforms (2 live products) — temporarily commented out; uncomment to restore
        {showLive && (
          <div className="mt-12">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-mono text-xs font-semibold tracking-wider text-ink-muted uppercase">
                Public Live Platforms
              </h3>
              <span className="font-mono text-xs text-ink-muted">
                {LIVE_PROJECTS.length} live products
              </span>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              {LIVE_PROJECTS.map((project, idx) => (
                <Reveal key={project.slug} delay={0.06 * idx}>
                  <article className="glass-panel glass-panel-hover group flex h-full flex-col overflow-hidden rounded-2xl">
                    <div className="relative overflow-hidden border-b border-white/10 bg-canvas">
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        width={project.imageWidth}
                        height={project.imageHeight}
                        loading="lazy"
                        className="aspect-[3/2] w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-canvas/85 via-canvas/10 to-transparent opacity-80 transition group-hover:opacity-65" />

                      <div className="absolute right-4 bottom-4 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setPreviewProject(project)}
                          aria-label={`Preview ${project.title} screenshot`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-canvas/85 text-ink backdrop-blur-md transition hover:border-accent hover:text-accent"
                        >
                          <Eye className="h-4 w-4" aria-hidden="true" />
                        </button>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${project.title} live website`}
                            className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-accent px-3.5 text-xs font-semibold text-accent-ink shadow-md transition hover:bg-emerald-300"
                          >
                            Live Site
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant="accent">{project.category}</Badge>
                        <span className="font-mono text-xs text-ink-muted">
                          {project.year}
                        </span>
                      </div>

                      <h4 className="mt-4 font-display text-2xl font-bold text-ink">
                        <Link
                          to={`/projects/${project.slug}`}
                          className="transition hover:text-accent"
                        >
                          {project.title}
                        </Link>
                      </h4>

                      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-secondary">
                        {project.shortDescription}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.capabilities.map((cap) => (
                          <span
                            key={cap}
                            className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-ink-muted"
                          >
                            {cap}
                          </span>
                        ))}
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                        <Link
                          to={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition hover:text-emerald-300"
                        >
                          View Project Details
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted transition hover:text-ink"
                          >
                            {project.liveUrl.replace(/^https?:\/\/|\/$/g, '')}
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        )}
        */}

        {/* Enterprise & Fintech Systems */}
        <div className="mt-12">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-ink-muted uppercase">
              Enterprise &amp; Fintech Domain Systems Delivered
            </h3>
            <span className="font-mono text-xs text-ink-muted">
              Proprietary financial &amp; banking architecture
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {ENTERPRISE_SYSTEMS.map((sys, idx) => {
              const Icon = systemIcons[sys.icon];
              return (
                <Reveal key={sys.id} delay={0.05 * idx}>
                  <article className="glass-panel glass-panel-hover flex h-full flex-col rounded-2xl p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <Badge variant="outline">{sys.domain}</Badge>
                    </div>

                    <h4 className="mt-4 font-display text-lg font-bold text-ink">
                      {sys.title}
                    </h4>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-secondary">
                      {sys.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                      {sys.capabilities.map((cap) => (
                        <span
                          key={cap}
                          className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-ink-muted"
                        >
                          {cap}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      {/* Screenshot Lightbox Modal — uncomment when restoring Public Live Platforms
      {previewProject && (
        <LightboxModal
          isOpen={Boolean(previewProject)}
          onClose={() => setPreviewProject(null)}
          imageSrc={previewProject.image}
          imageAlt={previewProject.imageAlt}
          title={previewProject.title}
          liveUrl={previewProject.liveUrl}
        />
      )}
      */}
    </section>
  );
}
