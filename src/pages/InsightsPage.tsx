import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Clock,
  // Uncomment FileCheck2 when restoring Planning Checklist link:
  // FileCheck2,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  INSIGHT_CATEGORIES,
  PUBLICATION_META,
  getCategoryBySlug,
  type InsightCategory,
} from '@/data/insightsMeta';
import { ALL_ARTICLES } from '@/data/articlesRegistry';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { ArticleCard } from '@/components/insights/ArticleCard';
import { NewsletterSection } from '@/components/insights/NewsletterSection';

const INITIAL_PAGE_SIZE = 9;

export function InsightsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | InsightCategory['slug']>('all');
  const [visibleCount, setVisibleCount] = useState(INITIAL_PAGE_SIZE);

  useDocumentMeta({
    title: 'Engineering Insights by John Mfula | Business Software & Architecture',
    description: PUBLICATION_META.description,
    canonicalPath: '/insights/',
  });

  const featuredArticle = useMemo(
    () => ALL_ARTICLES.find((a) => a.featured) ?? ALL_ARTICLES[0],
    []
  );

  const popularArticles = useMemo(
    () => ALL_ARTICLES.filter((a) => a.popular).slice(0, 4),
    []
  );

  const businessArticles = useMemo(
    () =>
      ALL_ARTICLES.filter((a) =>
        ['business-systems', 'business-automation', 'inventory-sales-crm'].includes(
          a.categorySlug
        )
      ),
    []
  );

  const technicalArticles = useMemo(
    () =>
      ALL_ARTICLES.filter((a) =>
        ['software-architecture', 'tutorials'].includes(a.categorySlug)
      ),
    []
  );

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_ARTICLES.filter((article) => {
      const matchesCat =
        selectedCategory === 'all' || article.categorySlug === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.primaryKeyword.toLowerCase().includes(q) ||
        article.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, selectedCategory]);

  const isFiltering = searchQuery.trim().length > 0 || selectedCategory !== 'all';
  const displayedArticles = filteredArticles.slice(0, visibleCount);

  return (
    <div className="bg-slate-50 text-slate-900">
      {/* Editorial Navy Hero */}
      <section className="relative overflow-hidden bg-[#0b1528] pt-28 pb-16 text-white sm:pt-36 sm:pb-20">
        <div
          className="pointer-events-none absolute inset-0 bg-arch-grid opacity-70 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_40%,transparent_100%)]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/15 px-3.5 py-1 font-mono text-xs font-semibold text-sky-300 uppercase">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              {PUBLICATION_META.name} · {PUBLICATION_META.authorLine}
            </div>
            <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-[1.1]">
              {PUBLICATION_META.tagline}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              {PUBLICATION_META.description}
            </p>
          </div>

          {/* Search & Quick Resource Bar */}
          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full max-w-xl">
              <Search
                className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <label htmlFor="insights-search" className="sr-only">
                Search Engineering Insights articles
              </label>
              <input
                id="insights-search"
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(INITIAL_PAGE_SIZE);
                }}
                placeholder="Search ERP, inventory, HR payroll, Laravel, Django, Elixir..."
                className="w-full rounded-xl border border-slate-700 bg-slate-900/90 py-3 pr-10 pl-11 text-sm text-white placeholder:text-slate-400 focus:border-sky-400 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Temporarily disabled commercial consultation & checklist CTAs:
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/consultation/"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
              >
                Request Consultation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/consultation/#planning-checklist"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:border-sky-400/50 hover:text-white"
              >
                <FileCheck2 className="h-4 w-4 text-sky-400" aria-hidden="true" />
                Software Planning Checklist
              </Link>
            </div>
            */}
          </div>

          {/* Category Filter Strip */}
          <div
            role="tablist"
            aria-label="Filter articles by category"
            className="mt-7 flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => {
                setSelectedCategory('all');
                setVisibleCount(INITIAL_PAGE_SIZE);
              }}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                selectedCategory === 'all'
                  ? 'bg-white text-slate-900'
                  : 'border border-slate-700 bg-slate-900/60 text-slate-300 hover:border-slate-500 hover:text-white'
              }`}
            >
              All Topics ({ALL_ARTICLES.length})
            </button>
            {INSIGHT_CATEGORIES.map((cat) => {
              const count = ALL_ARTICLES.filter((a) => a.categorySlug === cat.slug).length;
              const active = selectedCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(cat.slug);
                    setVisibleCount(INITIAL_PAGE_SIZE);
                  }}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-blue-600 text-white'
                      : 'border border-slate-700 bg-slate-900/60 text-slate-300 hover:border-slate-500 hover:text-white'
                  }`}
                >
                  {cat.shortName} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:px-6 lg:px-8">
        {/* Featured Article Spotlight (shown when not actively searching/filtering) */}
        {!isFiltering && featuredArticle && (
          <section aria-labelledby="featured-heading">
            <div className="mb-5 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-blue-700" aria-hidden="true" />
              <h2
                id="featured-heading"
                className="font-mono text-xs font-bold tracking-wider text-blue-800 uppercase"
              >
                Featured Editorial Guide
              </h2>
            </div>

            <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid lg:grid-cols-12">
              <Link
                to={featuredArticle.url}
                className="block bg-slate-900 lg:col-span-6"
              >
                <img
                  src={featuredArticle.featuredImage}
                  alt={featuredArticle.imageAlt}
                  width={1200}
                  height={630}
                  className="h-full w-full object-cover"
                />
              </Link>
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-6">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <Link
                    to={`/insights/${featuredArticle.categorySlug}/`}
                    className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 font-mono font-semibold text-blue-800"
                  >
                    {getCategoryBySlug(featuredArticle.categorySlug)?.name}
                  </Link>
                  <span className="inline-flex items-center gap-1 font-mono text-slate-500">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {featuredArticle.readingTime}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  <Link
                    to={featuredArticle.url}
                    className="transition hover:text-blue-700"
                  >
                    {featuredArticle.title}
                  </Link>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {featuredArticle.excerpt}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <Link
                    to={featuredArticle.url}
                    className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    Read Full Guide
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  {/* Temporarily disabled commercial service link:
                  <Link
                    to={`/services/${featuredArticle.ctaServiceSlug}/`}
                    className="text-sm font-semibold text-blue-700 hover:underline"
                  >
                    Explore ERP &amp; Business Software →
                  </Link>
                  */}
                </div>
              </div>
            </article>
          </section>
        )}

        {/* Latest / Filtered Articles Grid */}
        <section aria-labelledby="articles-catalog-heading">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2
                id="articles-catalog-heading"
                className="font-display text-2xl font-bold text-slate-900 sm:text-3xl"
              >
                {isFiltering
                  ? `Matching Articles (${filteredArticles.length})`
                  : 'Latest Articles & Guides'}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {isFiltering
                  ? 'Filtered by your active search term or category selection.'
                  : 'Complete business software guides, architecture blueprints, and verified backend tutorials.'}
              </p>
            </div>
            {isFiltering && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="text-xs font-semibold text-blue-700 hover:underline"
              >
                Reset filters
              </button>
            )}
          </div>

          {displayedArticles.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
              <p className="font-display text-lg font-bold text-slate-900">
                No articles matched &ldquo;{searchQuery}&rdquo;
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Try searching for ERP, inventory, CRM, HR payroll, Laravel, Django, or Elixir.
              </p>
            </div>
          ) : (
            <>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {displayedArticles.map((article) => (
                  <ArticleCard key={article.slug} article={article} />
                ))}
              </div>

              {visibleCount < filteredArticles.length && (
                <div className="mt-10 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + 6)}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-xs transition hover:border-blue-400 hover:text-blue-700"
                  >
                    Load More Articles ({filteredArticles.length - visibleCount} remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </section>

        {/* Dedicated Category Directory */}
        {!isFiltering && (
          <section aria-labelledby="categories-directory-heading">
            <div className="mb-6">
              <p className="font-mono text-xs font-bold tracking-wider text-blue-700 uppercase">
                Publication Pillars
              </p>
              <h2
                id="categories-directory-heading"
                className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl"
              >
                Browse by Category
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {INSIGHT_CATEGORIES.map((cat) => {
                const count = ALL_ARTICLES.filter((a) => a.categorySlug === cat.slug).length;
                return (
                  <Link
                    key={cat.slug}
                    to={`/insights/${cat.slug}/`}
                    className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-bold tracking-wider text-blue-700 uppercase">
                          {cat.audience === 'business'
                            ? 'Business Leaders'
                            : 'Engineering Track'}
                        </span>
                        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-xs font-semibold text-slate-700">
                          {count} guides
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-lg font-bold text-slate-900 group-hover:text-blue-700">
                        {cat.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {cat.metaDescription}
                      </p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
                      Open category hub
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* Curated Track Split: Business Leaders vs Technical Engineers + Popular */}
        {!isFiltering && (
          <section className="grid gap-8 lg:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="font-mono text-[11px] font-bold tracking-wider text-blue-700 uppercase">
                Most Read
              </p>
              <h2 className="mt-1 font-display text-xl font-bold text-slate-900">
                Popular Articles
              </h2>
              <ul className="mt-4 divide-y divide-slate-100">
                {popularArticles.map((art) => (
                  <li key={art.slug} className="py-3 first:pt-0 last:pb-0">
                    <Link
                      to={art.url}
                      className="block text-sm font-semibold text-slate-900 transition hover:text-blue-700"
                    >
                      {art.title}
                    </Link>
                    <span className="mt-1 block font-mono text-[11px] text-slate-500">
                      {getCategoryBySlug(art.categorySlug)?.shortName} · {art.readingTime}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="font-mono text-[11px] font-bold tracking-wider text-emerald-700 uppercase">
                For Decision Makers
              </p>
              <h2 className="mt-1 font-display text-xl font-bold text-slate-900">
                Business Technology Guides
              </h2>
              <ul className="mt-4 divide-y divide-slate-100">
                {businessArticles.slice(0, 5).map((art) => (
                  <li key={art.slug} className="py-3 first:pt-0 last:pb-0">
                    <Link
                      to={art.url}
                      className="block text-sm font-semibold text-slate-900 transition hover:text-blue-700"
                    >
                      {art.title}
                    </Link>
                    <span className="mt-1 block font-mono text-[11px] text-slate-500">
                      {art.readingTime}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="font-mono text-[11px] font-bold tracking-wider text-indigo-700 uppercase">
                For Developers &amp; Architects
              </p>
              <h2 className="mt-1 font-display text-xl font-bold text-slate-900">
                Architecture &amp; Tutorials
              </h2>
              <ul className="mt-4 divide-y divide-slate-100">
                {technicalArticles.map((art) => (
                  <li key={art.slug} className="py-3 first:pt-0 last:pb-0">
                    <Link
                      to={art.url}
                      className="block text-sm font-semibold text-slate-900 transition hover:text-blue-700"
                    >
                      {art.title}
                    </Link>
                    <span className="mt-1 block font-mono text-[11px] text-slate-500">
                      {art.readingTime}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* Consultation & Interactive Tools Conversion Banner — temporarily disabled
        <section className="rounded-3xl border border-blue-200 bg-gradient-to-r from-blue-50 via-white to-sky-50 p-7 sm:p-10">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs font-bold tracking-wider text-blue-700 uppercase">
                Turn Insights Into Action
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Planning a Custom ERP, Inventory, CRM, or Automation Project?
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                Use our interactive Project Brief Generator, Scope &amp; Complexity Estimator,
                or download the Business Software Planning Checklist before booking a technical consultation.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <Link
                to="/consultation/"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Open Consultation Hub
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/services/business-software-automation/"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:border-blue-400 hover:text-blue-700"
              >
                View Services
              </Link>
            </div>
          </div>
        </section>
        */}

        <NewsletterSection />
      </div>
    </div>
  );
}
