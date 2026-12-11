import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Link2,
  Linkedin,
  List,
  MessageCircle,
  RefreshCw,
  Share2,
} from 'lucide-react';
import {
  AUTHOR_PROFILE,
  PUBLICATION_META,
  getCategoryBySlug,
} from '@/data/insightsMeta';
import {
  getArticleByRoute,
  getRelatedArticles,
} from '@/data/articlesRegistry';
import { SITE_META } from '@/data/portfolioData';
import { extractTocHeadings } from '@/utils/markdown';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
// Uncomment buildWhatsAppUrl and ArticleCtaBanner when restoring article consultation CTAs:
import { /* buildWhatsAppUrl, */ trackEvent } from '@/utils/analytics';
import { MarkdownRenderer } from '@/components/insights/MarkdownRenderer';
// import { ArticleCtaBanner } from '@/components/insights/ArticleCtaBanner';
import { AuthorBioCard } from '@/components/insights/AuthorBioCard';
import { ArticleCard } from '@/components/insights/ArticleCard';
import { NewsletterSection } from '@/components/insights/NewsletterSection';

export function ArticlePage() {
  const { categorySlug, slug } = useParams<{ categorySlug: string; slug: string }>();
  const [copiedLink, setCopiedLink] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  const article =
    categorySlug && slug ? getArticleByRoute(categorySlug, slug) : undefined;
  const category = article ? getCategoryBySlug(article.categorySlug) : undefined;

  const tocHeadings = useMemo(
    () => (article ? extractTocHeadings(article.body) : []),
    [article]
  );

  const relatedArticles = useMemo(
    () => (article ? getRelatedArticles(article, 3) : []),
    [article]
  );

  useDocumentMeta({
    title: article
      ? `${article.seoTitle} | Engineering Insights`
      : 'Article Not Found | Engineering Insights',
    description: article?.metaDescription,
    canonicalPath: article?.url,
    ogType: article ? 'article' : 'website',
    ogImage: article ? `${PUBLICATION_META.siteUrl}${article.ogImage}` : undefined,
    noIndex: !article,
  });

  useEffect(() => {
    if (article) {
      trackEvent('article_view', {
        article_slug: article.slug,
        category: article.categorySlug,
        reading_time: article.readingTime,
      });
    }
  }, [article]);

  if (!article || !category) {
    return (
      <section className="mx-auto max-w-3xl px-4 pt-36 pb-24 text-center sm:px-6">
        <h1 className="font-display text-3xl font-bold text-ink">Article not found</h1>
        <p className="mt-3 text-ink-secondary">
          The article you requested could not be found in Engineering Insights.
        </p>
        <Link
          to="/insights/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Browse Engineering Insights
        </Link>
      </section>
    );
  }

  const canonicalUrl = `${PUBLICATION_META.siteUrl}${article.url}`;
  const shareWhatsApp = `https://wa.me/?text=${encodeURIComponent(
    `${article.title} — ${canonicalUrl}`
  )}`;
  const shareLinkedIn = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
    canonicalUrl
  )}`;
  const shareX = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    article.title
  )}&url=${encodeURIComponent(canonicalUrl)}`;

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(canonicalUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  return (
    <article className="bg-white text-slate-900">
      {/* Dark Navy Editorial Header */}
      <header className="bg-[#0b1528] pt-28 pb-14 text-white sm:pt-34 sm:pb-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-slate-400"
          >
            <Link to="/" className="transition hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <Link to="/insights/" className="transition hover:text-white">
              Engineering Insights
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <Link
              to={`/insights/${category.slug}/`}
              className="transition hover:text-white"
            >
              {category.name}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate text-sky-300" aria-current="page">
              {article.title}
            </span>
          </nav>

          <Link
            to={`/insights/${category.slug}/`}
            className="inline-flex items-center rounded-full border border-sky-400/35 bg-sky-500/15 px-3.5 py-1 font-mono text-xs font-semibold text-sky-300 transition hover:bg-sky-500/25"
          >
            {category.name}
          </Link>

          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
            {article.title}
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {article.excerpt}
          </p>

          {/* Author & Metadata Bar */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-6">
            <Link
              to={AUTHOR_PROFILE.url}
              className="flex items-center gap-3 transition hover:opacity-90"
            >
              <img
                src={SITE_META.portrait.src}
                alt={SITE_META.portrait.alt}
                width={44}
                height={44}
                className="h-11 w-11 rounded-full border border-slate-700 object-cover object-top"
              />
              <div>
                <p className="text-sm font-bold text-white">{article.author}</p>
                <p className="text-xs text-slate-400">{AUTHOR_PROFILE.designation}</p>
              </div>
            </Link>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                Published <time dateTime={article.publishedAt}>{article.publishedAt}</time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <RefreshCw className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                Updated <time dateTime={article.updatedAt}>{article.updatedAt}</time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                {article.readingTime}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Featured 1200x630 Visual */}
      <div className="mx-auto max-w-5xl px-4 pt-8 sm:px-6 lg:px-8">
        <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-lg">
          <img
            src={article.featuredImage}
            alt={article.imageAlt}
            width={1200}
            height={630}
            className="aspect-[1200/630] w-full object-cover"
          />
          {article.imageCaption && (
            <figcaption className="border-t border-slate-200 bg-slate-50 px-5 py-3 text-xs text-slate-600">
              {article.imageCaption}
            </figcaption>
          )}
        </figure>
      </div>

      {/* Main Content + Sticky TOC Sidebar */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Desktop Sticky TOC & Quick Actions */}
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-24 space-y-6">
              {tocHeadings.length > 0 && (
                <nav
                  aria-label="Table of contents"
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
                >
                  <p className="flex items-center gap-2 font-mono text-xs font-bold tracking-wider text-slate-900 uppercase">
                    <List className="h-4 w-4 text-blue-700" aria-hidden="true" />
                    On This Page
                  </p>
                  <ul className="mt-3.5 space-y-2 text-xs leading-snug">
                    {tocHeadings.map((h) => (
                      <li key={h.id} className={h.level === 3 ? 'pl-3' : ''}>
                        <a
                          href={`#${h.id}`}
                          className="block text-slate-600 transition hover:text-blue-700"
                        >
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}

              {/* Sidebar Consultation Card — temporarily disabled commercial CTA
              <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-5">
                <p className="font-mono text-[11px] font-bold tracking-wider text-blue-800 uppercase">
                  Need Expert Help?
                </p>
                <p className="mt-2 font-display text-sm font-bold text-slate-900">
                  {article.ctaHeadline}
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <Link
                    to="/consultation/"
                    onClick={() =>
                      trackEvent('consultation_cta_click', {
                        source: `sidebar_${article.slug}`,
                      })
                    }
                    className="inline-flex items-center justify-center rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-800"
                  >
                    {article.ctaButtonLabel}
                  </Link>
                  <a
                    href={buildWhatsAppUrl(SITE_META.phoneHref, article.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('whatsapp_click', { source: `sidebar_${article.slug}` })
                    }
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-600/30 bg-white px-4 py-2 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-50"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    WhatsApp John
                  </a>
                </div>
              </div>
              */}
            </div>
          </aside>

          {/* Editorial Reading Column */}
          <div className="min-w-0 lg:col-span-9 xl:col-span-8">
            {/* Mobile Collapsible TOC */}
            {tocHeadings.length > 0 && (
              <div className="mb-8 rounded-2xl border border-slate-200 bg-slate-50 lg:hidden">
                <button
                  type="button"
                  onClick={() => setMobileTocOpen((prev) => !prev)}
                  aria-expanded={mobileTocOpen}
                  className="flex w-full items-center justify-between px-5 py-3.5 text-left text-sm font-bold text-slate-900"
                >
                  <span className="inline-flex items-center gap-2">
                    <List className="h-4 w-4 text-blue-700" aria-hidden="true" />
                    Table of Contents
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-slate-500 transition ${
                      mobileTocOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {mobileTocOpen && (
                  <ul className="space-y-2 border-t border-slate-200 px-5 py-4 text-sm">
                    {tocHeadings.map((h) => (
                      <li key={h.id} className={h.level === 3 ? 'pl-4 text-xs' : ''}>
                        <a
                          href={`#${h.id}`}
                          onClick={() => setMobileTocOpen(false)}
                          className="text-slate-700 hover:text-blue-700"
                        >
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {/* Article Prose */}
            <MarkdownRenderer content={article.body} articleSlug={article.slug} />

            {/* Contextual Conversion CTA — temporarily disabled commercial CTA
            <ArticleCtaBanner
              headline={article.ctaHeadline}
              description={article.ctaDescription}
              serviceSlug={article.ctaServiceSlug}
              buttonLabel={article.ctaButtonLabel}
              whatsappMessage={article.whatsappMessage}
              sourceLabel={`article_${article.slug}`}
            />
            */}

            {/* FAQs Accordion */}
            {article.faqs.length > 0 && (
              <section
                aria-labelledby="article-faqs-heading"
                className="my-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8"
              >
                <p className="font-mono text-xs font-bold tracking-wider text-blue-700 uppercase">
                  Common Questions
                </p>
                <h2
                  id="article-faqs-heading"
                  className="mt-1 font-display text-2xl font-bold text-slate-900"
                >
                  Frequently Asked Questions
                </h2>

                <div className="mt-5 divide-y divide-slate-200">
                  {article.faqs.map((faq, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div key={faq.question} className="py-4 first:pt-2 last:pb-0">
                        <button
                          type="button"
                          onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                          aria-expanded={isOpen}
                          className="flex w-full items-start justify-between gap-4 text-left"
                        >
                          <span className="font-display text-base font-bold text-slate-900">
                            {faq.question}
                          </span>
                          <ChevronDown
                            className={`mt-1 h-4 w-4 shrink-0 text-slate-500 transition ${
                              isOpen ? 'rotate-180 text-blue-700' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                        {isOpen && (
                          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                            {faq.answer}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Tags & Social Share Strip */}
            <div className="my-8 flex flex-col justify-between gap-5 border-y border-slate-200 py-6 sm:flex-row sm:items-center">
              <div className="flex flex-wrap gap-2">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 font-mono text-xs text-slate-700"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                  <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Share:
                </span>
                <a
                  href={shareLinkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on LinkedIn"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-400 hover:text-blue-700"
                >
                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                  LinkedIn
                </a>
                <a
                  href={shareWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on WhatsApp"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-emerald-400 hover:text-emerald-700"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  WhatsApp
                </a>
                <a
                  href={shareX}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on X"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
                >
                  X
                </a>
                <button
                  type="button"
                  onClick={handleCopyUrl}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-400 hover:text-blue-700"
                >
                  {copiedLink ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy URL
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Author Biography */}
            <AuthorBioCard />

            {/* Back to Publication Link */}
            <div className="mt-8">
              <Link
                to="/insights/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-blue-900"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to all Engineering Insights articles
              </Link>
            </div>
          </div>
        </div>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section aria-labelledby="related-articles-heading" className="mt-16 border-t border-slate-200 pt-14">
            <p className="font-mono text-xs font-bold tracking-wider text-blue-700 uppercase">
              Continue Reading
            </p>
            <h2
              id="related-articles-heading"
              className="mt-1 font-display text-2xl font-bold text-slate-900"
            >
              Related Articles
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {relatedArticles.map((rel) => (
                <ArticleCard key={rel.slug} article={rel} />
              ))}
            </div>
          </section>
        )}

        {/* Newsletter */}
        <div className="mt-16">
          <NewsletterSection />
        </div>
      </div>
    </article>
  );
}
