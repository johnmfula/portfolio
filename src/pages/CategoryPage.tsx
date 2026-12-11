import { Link, useParams } from 'react-router-dom';
// Uncomment ArrowRight, MessageCircle, SITE_META, buildWhatsAppUrl, trackEvent when restoring category service CTAs:
import { ArrowLeft, /* ArrowRight, */ ChevronRight /* , MessageCircle */ } from 'lucide-react';
import {
  INSIGHT_CATEGORIES,
  getCategoryBySlug,
} from '@/data/insightsMeta';
import { getArticlesByCategory } from '@/data/articlesRegistry';
// import { SITE_META } from '@/data/portfolioData';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
// import { buildWhatsAppUrl, trackEvent } from '@/utils/analytics';
import { ArticleCard } from '@/components/insights/ArticleCard';
import { NewsletterSection } from '@/components/insights/NewsletterSection';

export function CategoryPage() {
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const category = categorySlug ? getCategoryBySlug(categorySlug) : undefined;

  useDocumentMeta({
    title: category
      ? category.seoTitle
      : 'Category Not Found | Engineering Insights',
    description: category?.metaDescription,
    canonicalPath: category ? `/insights/${category.slug}/` : undefined,
    noIndex: !category,
  });

  if (!category) {
    return (
      <section className="mx-auto max-w-3xl px-4 pt-36 pb-24 text-center sm:px-6">
        <h1 className="font-display text-3xl font-bold text-ink">Category not found</h1>
        <p className="mt-3 text-ink-secondary">
          The Engineering Insights category you requested does not exist.
        </p>
        <Link
          to="/insights/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Engineering Insights
        </Link>
      </section>
    );
  }

  const articles = getArticlesByCategory(category.slug);
  const otherCategories = INSIGHT_CATEGORIES.filter((c) => c.slug !== category.slug);
  // Temporarily disabled commercial WhatsApp CTA:
  // const whatsappUrl = buildWhatsAppUrl(
  //   SITE_META.phoneHref,
  //   `Hello John, I was reading your ${category.name} articles on Engineering Insights and would like to discuss a software project for my organisation.`
  // );

  return (
    <div className="bg-slate-50 text-slate-900">
      {/* Category Hero */}
      <header className="bg-[#0b1528] pt-28 pb-14 text-white sm:pt-36 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
            <Link to="/" className="transition hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link to="/insights/" className="transition hover:text-white">
              Engineering Insights
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-medium text-sky-300" aria-current="page">
              {category.name}
            </span>
          </nav>

          <p className="font-mono text-xs font-semibold tracking-wider text-sky-400 uppercase">
            {category.audience === 'business'
              ? 'Business Technology Track'
              : 'Software Engineering Track'}{' '}
            · {articles.length} Articles
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {category.name}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {category.intro}
          </p>

          {/* Temporarily disabled commercial service & WhatsApp project CTAs:
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              to={`/services/${category.relatedServiceSlug}/`}
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              Related Service: {category.relatedServiceLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { source: `category_${category.slug}` })}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-5 py-2.5 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-500/25"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Discuss on WhatsApp
            </a>
          </div>
          */}
        </div>
      </header>

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:px-6 lg:px-8">
        {/* Category Articles */}
        <section aria-label={`${category.name} articles`}>
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </section>

        {/* Other Categories */}
        <section aria-labelledby="more-categories-heading">
          <h2
            id="more-categories-heading"
            className="font-display text-xl font-bold text-slate-900"
          >
            Explore Other Categories
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {otherCategories.map((cat) => (
              <Link
                key={cat.slug}
                to={`/insights/${cat.slug}/`}
                className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-sm"
              >
                <p className="font-display text-base font-bold text-slate-900">
                  {cat.name}
                </p>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                  {cat.metaDescription}
                </p>
              </Link>
            ))}
          </div>
        </section>

        <NewsletterSection />
      </div>
    </div>
  );
}
