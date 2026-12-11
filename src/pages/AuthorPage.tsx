import { Link } from 'react-router-dom';
import {
  // Uncomment ArrowRight, MessageCircle, buildWhatsAppUrl, trackEvent when restoring consultation CTAs:
  // ArrowRight,
  Award,
  BadgeCheck,
  Briefcase,
  ExternalLink,
  Github,
  Linkedin,
  MapPin,
  // MessageCircle,
} from 'lucide-react';
import { AUTHOR_PROFILE } from '@/data/insightsMeta';
import { ALL_ARTICLES } from '@/data/articlesRegistry';
import { CERTIFICATIONS_LIST, EDUCATION_LIST, EXPERIENCE_LIST, SITE_META } from '@/data/portfolioData';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
// import { buildWhatsAppUrl, trackEvent } from '@/utils/analytics';
import { ArticleCard } from '@/components/insights/ArticleCard';

export function AuthorPage() {
  useDocumentMeta({
    title: 'John Mfula — Author & Software Engineer | Engineering Insights',
    description: AUTHOR_PROFILE.bio,
    canonicalPath: AUTHOR_PROFILE.url,
  });

  // Temporarily disabled commercial WhatsApp CTA:
  // const whatsappUrl = buildWhatsAppUrl(
  //   SITE_META.phoneHref,
  //   'Hello John, I found your profile on Engineering Insights and would like to discuss a software project.'
  // );

  return (
    <div className="bg-slate-50 text-slate-900">
      <header className="bg-[#0b1528] pt-28 pb-16 text-white sm:pt-36">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 md:flex-row md:items-center">
            <img
              src={SITE_META.portrait.src}
              alt={SITE_META.portrait.alt}
              width={160}
              height={160}
              className="h-36 w-36 shrink-0 rounded-3xl border-2 border-sky-400/30 object-cover object-top shadow-xl"
            />
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-sky-400 uppercase">
                Author Profile · Engineering Insights
              </p>
              <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                {AUTHOR_PROFILE.name}
              </h1>
              <p className="mt-2 text-base font-medium text-sky-200">
                {AUTHOR_PROFILE.designation}
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                {AUTHOR_PROFILE.location}
              </p>

              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {AUTHOR_PROFILE.bio}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {/* Temporarily disabled commercial consultation & project WhatsApp CTAs:
                <Link
                  to="/consultation/"
                  className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500"
                >
                  Request a Consultation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { source: 'author_page' })}
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-5 py-2.5 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-500/25"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>
                */}
                <a
                  href={SITE_META.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-sky-400"
                >
                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                  LinkedIn
                </a>
                <a
                  href={SITE_META.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-sky-400"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  GitHub
                </a>
                <a
                  href={SITE_META.social.credly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-sky-400"
                >
                  <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Credly
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl space-y-14 px-4 py-14 sm:px-6 lg:px-8">
        {/* Background & Credentials */}
        <section className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-7 lg:col-span-7">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Engineering Background &amp; Editorial Focus
            </h2>
            {AUTHOR_PROFILE.extendedBio.map((p, idx) => (
              <p key={idx} className="text-sm leading-relaxed text-slate-600 sm:text-base">
                {p}
              </p>
            ))}
            <div className="pt-2">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline"
              >
                View Full Engineering Portfolio →
              </Link>
            </div>
          </div>

          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-7 lg:col-span-5">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Verified Career &amp; Qualifications
            </h2>
            <ul className="space-y-3 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                <span>
                  <strong>{EXPERIENCE_LIST[0].role}</strong> at {EXPERIENCE_LIST[0].company} ({EXPERIENCE_LIST[0].period})
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Award className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                <span>
                  <strong>{EDUCATION_LIST[0].degree}</strong>, {EDUCATION_LIST[0].institution} ({EDUCATION_LIST[0].honor})
                </span>
              </li>
              {CERTIFICATIONS_LIST.map((cert) => (
                <li key={cert.name} className="flex items-start gap-2.5">
                  <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span>
                    <a
                      href={cert.credentialUrl ?? SITE_META.social.credly}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-slate-900 transition hover:text-blue-700 hover:underline"
                    >
                      {cert.name}
                    </a>{' '}
                    — {cert.provider} ({cert.year})
                  </span>
                </li>
              ))}
            </ul>
            <div className="border-t border-slate-100 pt-3">
              <a
                href={SITE_META.social.credly}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 transition hover:text-emerald-800 hover:underline"
              >
                <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                View Verified Credly Badges
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* All Published Articles */}
        <section aria-labelledby="author-articles-heading">
          <div className="mb-6 flex items-baseline justify-between">
            <h2
              id="author-articles-heading"
              className="font-display text-2xl font-bold text-slate-900"
            >
              Articles by {AUTHOR_PROFILE.name} ({ALL_ARTICLES.length})
            </h2>
            <Link
              to="/insights/"
              className="text-sm font-semibold text-blue-700 hover:underline"
            >
              Publication Hub →
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ALL_ARTICLES.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
