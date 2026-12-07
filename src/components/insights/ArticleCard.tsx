import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { type ArticleRecord } from '@/data/insightsMeta';
import { getCategoryBySlug } from '@/data/insightsMeta';

interface ArticleCardProps {
  article: ArticleRecord;
  variant?: 'light' | 'dark';
}

export function ArticleCard({ article, variant = 'light' }: ArticleCardProps) {
  const category = getCategoryBySlug(article.categorySlug);
  const isDark = variant === 'dark';

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border transition duration-200 ${
        isDark
          ? 'glass-panel glass-panel-hover'
          : 'border-slate-200 bg-white shadow-xs hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-lg hover:shadow-slate-900/5'
      }`}
    >
      <Link to={article.url} className="block overflow-hidden bg-slate-900">
        <img
          src={article.featuredImage}
          alt={article.imageAlt}
          width={1200}
          height={630}
          loading="lazy"
          className="aspect-[1200/630] w-full object-cover transition duration-300 group-hover:scale-[1.02]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          {category && (
            <Link
              to={`/insights/${category.slug}/`}
              className={`inline-flex items-center rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold transition ${
                isDark
                  ? 'border border-accent/25 bg-accent/10 text-accent hover:bg-accent/20'
                  : 'border border-blue-200 bg-blue-50 text-blue-800 hover:bg-blue-100'
              }`}
            >
              {category.shortName}
            </Link>
          )}
          <span
            className={`inline-flex items-center gap-1 font-mono ${
              isDark ? 'text-ink-muted' : 'text-slate-500'
            }`}
          >
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {article.readingTime}
          </span>
        </div>

        <h3
          className={`mt-3.5 font-display text-lg font-bold leading-snug ${
            isDark ? 'text-ink' : 'text-slate-900'
          }`}
        >
          <Link
            to={article.url}
            className={`transition ${isDark ? 'hover:text-accent' : 'hover:text-blue-700'}`}
          >
            {article.title}
          </Link>
        </h3>

        <p
          className={`mt-2.5 flex-1 text-sm leading-relaxed ${
            isDark ? 'text-ink-secondary' : 'text-slate-600'
          }`}
        >
          {article.excerpt}
        </p>

        <div
          className={`mt-5 flex items-center justify-between border-t pt-4 text-xs ${
            isDark ? 'border-white/10 text-ink-muted' : 'border-slate-100 text-slate-500'
          }`}
        >
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            <time dateTime={article.publishedAt}>{article.publishedAt}</time>
          </span>

          <Link
            to={article.url}
            className={`inline-flex items-center gap-1 font-semibold transition ${
              isDark
                ? 'text-accent hover:text-emerald-300'
                : 'text-blue-700 hover:text-blue-900'
            }`}
          >
            Read article
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
