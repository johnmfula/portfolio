import { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  FileCheck2,
  GraduationCap,
  Layers,
  Megaphone,
  MessageCircle,
  Smartphone,
  Webhook,
} from 'lucide-react';
import { SERVICES_LIST, SITE_META } from '@/data/portfolioData';
import { ALL_ARTICLES } from '@/data/articlesRegistry';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { buildWhatsAppUrl, trackEvent } from '@/utils/analytics';
import { Reveal } from '@/components/ui/Reveal';
import { Badge } from '@/components/ui/Badge';

const serviceIconMap = {
  layers: Layers,
  code: Code2,
  smartphone: Smartphone,
  webhook: Webhook,
  megaphone: Megaphone,
  graduation: GraduationCap,
};

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const service = SERVICES_LIST.find((s) => s.slug === slug);

  useDocumentMeta({
    title: service
      ? `${service.title} — Services | John Mfula`
      : 'Service Not Found | John Mfula',
    description: service?.summary,
    canonicalPath: service ? `/services/${service.slug}/` : undefined,
    noIndex: !service,
  });

  useEffect(() => {
    if (service) {
      trackEvent('service_page_view', { service_slug: service.slug });
    }
  }, [service]);

  if (!service) {
    return (
      <section className="mx-auto max-w-3xl px-4 pt-36 pb-24 text-center sm:px-6">
        <h1 className="font-display text-3xl font-bold text-ink">Service not found</h1>
        <p className="mt-3 text-ink-secondary">
          The service page you requested is unavailable.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-ink transition hover:bg-emerald-300"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Return Home
        </Link>
      </section>
    );
  }

  const Icon = serviceIconMap[service.icon];
  const whatsappUrl = buildWhatsAppUrl(
    SITE_META.phoneHref,
    `Hello John, I am interested in your ${service.title} service and would like to discuss my organisation's requirements.`
  );

  const relatedInsights = ALL_ARTICLES.filter(
    (a) => a.ctaServiceSlug === service.slug
  ).slice(0, 3);

  return (
    <article className="pt-28 pb-24 sm:pt-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Back Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <button
            type="button"
            onClick={() => navigate('/', { state: { scrollTo: 'services' } })}
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to All Services
          </button>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Main Content */}
          <div className="space-y-12 lg:col-span-8">
            <Reveal>
              <div className="inline-flex h-13 w-13 items-center justify-center rounded-2xl border border-accent/25 bg-accent/10 text-accent">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
                {service.title}
              </h1>
              <p className="mt-4 text-lg font-medium text-accent/90">
                {service.tagline}
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-secondary">
                {service.summary}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to="/consultation/"
                  onClick={() =>
                    trackEvent('consultation_cta_click', {
                      source: `service_${service.slug}`,
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-ink transition hover:bg-emerald-300"
                >
                  Request a Consultation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('whatsapp_click', { source: `service_${service.slug}` })
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-500/20"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp John
                </a>
                <a
                  href="/resources/business-software-planning-checklist.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('checklist_download', { source: `service_${service.slug}` })
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-3 text-xs font-semibold text-ink-secondary transition hover:border-accent/40 hover:text-ink"
                >
                  <FileCheck2 className="h-4 w-4 text-accent" aria-hidden="true" />
                  Planning Checklist
                </a>
              </div>
            </Reveal>

            {/* Deliverables */}
            <Reveal delay={0.06}>
              <h2 className="font-display text-2xl font-bold text-ink">
                What&apos;s Included
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {service.deliverables.map((item) => (
                  <div key={item.title} className="glass-panel rounded-2xl p-5">
                    <h3 className="font-display text-base font-bold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Engineering Process */}
            <Reveal delay={0.1}>
              <h2 className="font-display text-2xl font-bold text-ink">
                Delivery Process
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {service.process.map((step) => (
                  <div key={step.step} className="glass-panel rounded-2xl p-5">
                    <span className="font-mono text-xs font-semibold text-accent">
                      STEP {step.step}
                    </span>
                    <h3 className="mt-2 font-display text-base font-bold text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Related Engineering Insights Reading */}
            {relatedInsights.length > 0 && (
              <Reveal delay={0.12}>
                <div className="glass-panel rounded-2xl p-6">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="inline-flex items-center gap-2 font-display text-xl font-bold text-ink">
                      <BookOpen className="h-5 w-5 text-accent" aria-hidden="true" />
                      Related Engineering Insights
                    </h2>
                    <Link
                      to="/insights/"
                      className="text-xs font-semibold text-accent hover:underline"
                    >
                      All Articles →
                    </Link>
                  </div>
                  <ul className="mt-4 divide-y divide-white/10">
                    {relatedInsights.map((art) => (
                      <li key={art.slug} className="py-3 first:pt-1 last:pb-0">
                        <Link
                          to={art.url}
                          className="block font-display text-sm font-bold text-ink transition hover:text-accent"
                        >
                          {art.title}
                        </Link>
                        <p className="mt-1 text-xs text-ink-muted">{art.excerpt}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            <Reveal delay={0.08}>
              <div className="glass-panel rounded-2xl p-6">
                <h2 className="font-display text-lg font-bold text-ink">
                  Ideal For
                </h2>
                <ul className="mt-4 space-y-3">
                  {service.idealFor.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="font-mono text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                    Core Stack &amp; Tools
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {service.technologies.map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-white/10 pt-6">
                  <h3 className="font-display text-base font-bold text-ink">
                    Ready to Start?
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                    Book a consultation or use the interactive Project Brief Generator to
                    outline your requirements.
                  </p>
                  <div className="mt-4 flex flex-col gap-2.5">
                    <Link
                      to="/consultation/"
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-accent-ink transition hover:bg-emerald-300"
                    >
                      Open Consultation Hub
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold text-emerald-200 transition hover:bg-emerald-500/20"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Other Services Quick Nav */}
            <Reveal delay={0.12}>
              <div className="glass-panel rounded-2xl p-6">
                <h2 className="font-mono text-xs font-semibold tracking-wider text-ink-muted uppercase">
                  All Services
                </h2>
                <ul className="mt-4 space-y-1.5">
                  {SERVICES_LIST.map((item) => {
                    const active = item.slug === service.slug;
                    return (
                      <li key={item.slug}>
                        <Link
                          to={`/services/${item.slug}/`}
                          className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                            active
                              ? 'border border-accent/30 bg-accent/10 text-accent'
                              : 'text-ink-secondary hover:bg-white/[0.04] hover:text-ink'
                          }`}
                        >
                          <span>{item.title}</span>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          </aside>
        </div>
      </div>
    </article>
  );
}
