import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { ALL_ARTICLES } from '@/data/articlesRegistry';
import { PUBLICATION_META } from '@/data/insightsMeta';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/ui/Reveal';
import { ArticleCard } from '@/components/insights/ArticleCard';

export function LatestInsightsSection() {
  const highlights = ALL_ARTICLES.filter((a) => a.featured || a.popular).slice(0, 3);

  if (highlights.length === 0) return null;

  return (
    <section
      id="insights-preview"
      aria-labelledby="insights-preview-heading"
      className="relative border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow={PUBLICATION_META.name}
            title="Practical Guides on ERP, Automation & Backend Architecture"
            description={PUBLICATION_META.description}
          />
          <Link
            to="/insights/"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-5 py-2.5 text-sm font-semibold text-accent transition hover:bg-accent/20"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            Explore All {ALL_ARTICLES.length} Articles
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {highlights.map((article, idx) => (
            <Reveal key={article.slug} delay={0.06 * idx}>
              <ArticleCard article={article} variant="dark" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
