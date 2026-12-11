import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Eye,
} from 'lucide-react';
import { LIVE_PROJECTS } from '@/data/portfolioData';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { Badge } from '@/components/ui/Badge';
import { Reveal } from '@/components/ui/Reveal';
import { LightboxModal } from '@/components/common/LightboxModal';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const projectIndex = LIVE_PROJECTS.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? LIVE_PROJECTS[projectIndex] : null;

  useDocumentMeta({
    title: project
      ? `${project.title} — Project Case Study | John Mfula`
      : 'Project Not Found | John Mfula',
    description: project?.shortDescription,
  });

  if (!project) {
    return (
      <section className="mx-auto max-w-3xl px-4 pt-36 pb-24 text-center sm:px-6">
        <h1 className="font-display text-3xl font-bold text-ink">Project not found</h1>
        <p className="mt-3 text-ink-secondary">
          The project you are looking for does not exist or may have moved.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-ink transition hover:bg-emerald-300"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Portfolio
        </Link>
      </section>
    );
  }

  const otherProject = LIVE_PROJECTS[(projectIndex + 1) % LIVE_PROJECTS.length];

  return (
    <article className="pt-28 pb-24 sm:pt-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <button
            type="button"
            onClick={() => navigate('/', { state: { scrollTo: 'projects' } })}
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Selected Work
          </button>
        </nav>

        {/* Header */}
        <Reveal>
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="accent">{project.category}</Badge>
            <Badge variant="outline">{project.year}</Badge>
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            {project.shortDescription}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-ink shadow-md shadow-accent/20 transition hover:bg-emerald-300"
              >
                Visit Live Website
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-ink transition hover:border-accent/40 hover:text-accent"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              Inspect Screenshot
            </button>
          </div>
        </Reveal>

        {/* Hero Preview */}
        <Reveal delay={0.08} className="mt-10">
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Open full-size screenshot of ${project.title}`}
            className="group relative block w-full overflow-hidden rounded-2xl border border-white/15 bg-canvas-elevated text-left shadow-2xl"
          >
            <img
              src={project.image}
              alt={project.imageAlt}
              width={project.imageWidth}
              height={project.imageHeight}
              className="aspect-[3/2] w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
            />
          </button>
        </Reveal>

        {/* Overview & Highlights */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <Reveal className="space-y-4 lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-ink">
              Project Overview
            </h2>
            {project.fullDescription.map((para, idx) => (
              <p key={idx} className="text-base leading-relaxed text-ink-secondary">
                {para}
              </p>
            ))}

            <h3 className="pt-4 font-display text-xl font-bold text-ink">
              Key Highlights
            </h3>
            <ul className="space-y-3">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="glass-panel rounded-2xl p-6">
              <h2 className="font-display text-lg font-bold text-ink">
                Project Snapshot
              </h2>
              <dl className="mt-5 divide-y divide-white/10 text-sm">
                <div className="flex justify-between py-3">
                  <dt className="text-ink-muted">Category</dt>
                  <dd className="font-medium text-ink">{project.category}</dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-ink-muted">Year</dt>
                  <dd className="font-mono font-medium text-ink">{project.year}</dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-ink-muted">Role</dt>
                  <dd className="font-medium text-ink">Full Stack Engineer</dd>
                </div>
                {project.liveUrl && (
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-ink-muted">Live URL</dt>
                    <dd className="truncate font-medium">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent hover:underline"
                      >
                        {project.liveUrl.replace(/^https?:\/\/|\/$/g, '')}
                      </a>
                    </dd>
                  </div>
                )}
              </dl>

              <div className="mt-5 border-t border-white/10 pt-5">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                  Capabilities
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.capabilities.map((cap) => (
                    <Badge key={cap}>{cap}</Badge>
                  ))}
                </div>
              </div>

              {/* Temporarily disabled commercial project CTA:
              <div className="mt-6 border-t border-white/10 pt-6">
                <p className="text-xs text-ink-muted">
                  Interested in building a similar platform?
                </p>
                <button
                  type="button"
                  onClick={() => navigate('/', { state: { scrollTo: 'contact' } })}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-accent-ink transition hover:bg-emerald-300"
                >
                  Start a Similar Project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              */}
            </div>
          </Reveal>
        </div>

        {/* Next Project Navigation */}
        {otherProject && otherProject.slug !== project.slug && (
          <Reveal delay={0.12} className="mt-14">
            <Link
              to={`/projects/${otherProject.slug}`}
              className="glass-panel glass-panel-hover flex flex-col justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center"
            >
              <div>
                <span className="font-mono text-xs text-accent uppercase">
                  Next Published Platform
                </span>
                <p className="mt-1 font-display text-xl font-bold text-ink">
                  {otherProject.title}
                </p>
                <p className="mt-1 text-sm text-ink-muted">{otherProject.category}</p>
              </div>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
                Explore Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          </Reveal>
        )}
      </div>

      <LightboxModal
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        imageSrc={project.image}
        imageAlt={project.imageAlt}
        title={project.title}
        liveUrl={project.liveUrl}
      />
    </article>
  );
}
