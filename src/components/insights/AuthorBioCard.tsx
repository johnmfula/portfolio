import { Link } from 'react-router-dom';
import { BadgeCheck, Github, Linkedin, ArrowUpRight } from 'lucide-react';
import { AUTHOR_PROFILE } from '@/data/insightsMeta';
import { SITE_META } from '@/data/portfolioData';

interface AuthorBioCardProps {
  compact?: boolean;
}

export function AuthorBioCard({ compact = false }: AuthorBioCardProps) {
  return (
    <aside
      aria-label="About the author"
      className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-7"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <Link to={AUTHOR_PROFILE.url} className="shrink-0">
          <img
            src={SITE_META.portrait.src}
            alt={SITE_META.portrait.alt}
            width={88}
            height={88}
            loading="lazy"
            className="h-20 w-20 rounded-2xl border border-slate-200 object-cover object-top shadow-xs"
          />
        </Link>
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[11px] font-semibold tracking-wider text-blue-700 uppercase">
            Written By
          </p>
          <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <Link
              to={AUTHOR_PROFILE.url}
              className="font-display text-xl font-bold text-slate-900 transition hover:text-blue-700"
            >
              {AUTHOR_PROFILE.name}
            </Link>
            <span className="text-xs font-medium text-slate-500">
              {AUTHOR_PROFILE.designation}
            </span>
          </div>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
            {AUTHOR_PROFILE.bio}
          </p>

          {!compact && (
            <div className="mt-4 flex flex-wrap items-center gap-2.5 text-xs font-semibold">
              <Link
                to={AUTHOR_PROFILE.url}
                className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-3.5 py-1.5 text-white transition hover:bg-blue-700"
              >
                Author Profile
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <a
                href={SITE_META.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3 py-1.5 text-slate-700 transition hover:border-blue-400 hover:text-blue-700"
              >
                <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={SITE_META.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3 py-1.5 text-slate-700 transition hover:border-blue-400 hover:text-blue-700"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                GitHub
              </a>
              <a
                href={SITE_META.social.credly}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3 py-1.5 text-slate-700 transition hover:border-blue-400 hover:text-blue-700"
              >
                <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Credly
              </a>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
