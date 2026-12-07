import {
  type ArticleFrontmatter,
  type ArticleRecord,
  type InsightCategory,
} from './insightsMeta';
import { countWords, parseArticleFile } from '@/utils/markdown';

const articleFiles = import.meta.glob<string>('../content/articles/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const parsedArticles: ArticleRecord[] = Object.entries(articleFiles)
  .map(([, raw]) => {
    const { data, body } = parseArticleFile<ArticleFrontmatter>(raw);
    return {
      ...data,
      url: `/insights/${data.categorySlug}/${data.slug}/`,
      body,
      wordCount: countWords(body),
    };
  })
  .sort((a, b) => a.id - b.id);

export const ALL_ARTICLES: ArticleRecord[] = parsedArticles;

export function getArticlesByCategory(categorySlug: InsightCategory['slug']): ArticleRecord[] {
  return ALL_ARTICLES.filter((article) => article.categorySlug === categorySlug);
}

export function getArticleByRoute(categorySlug: string, slug: string): ArticleRecord | undefined {
  return ALL_ARTICLES.find(
    (article) => article.categorySlug === categorySlug && article.slug === slug
  );
}

export function getArticleBySlug(slug: string): ArticleRecord | undefined {
  return ALL_ARTICLES.find((article) => article.slug === slug);
}

export function getRelatedArticles(article: ArticleRecord, limit = 3): ArticleRecord[] {
  const explicit = article.relatedSlugs
    .map((slug) => getArticleBySlug(slug))
    .filter((item): item is ArticleRecord => Boolean(item && item.slug !== article.slug));

  if (explicit.length >= limit) {
    return explicit.slice(0, limit);
  }

  const sameCategory = ALL_ARTICLES.filter(
    (item) =>
      item.slug !== article.slug &&
      item.categorySlug === article.categorySlug &&
      !explicit.some((e) => e.slug === item.slug)
  );

  const fallback = ALL_ARTICLES.filter(
    (item) =>
      item.slug !== article.slug &&
      !explicit.some((e) => e.slug === item.slug) &&
      !sameCategory.some((s) => s.slug === item.slug)
  );

  return [...explicit, ...sameCategory, ...fallback].slice(0, limit);
}
