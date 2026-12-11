import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

export function NotFoundPage() {
  useDocumentMeta({
    title: 'Page Not Found | John Mfula',
    description: 'The requested page could not be found on John Mfula’s portfolio.',
    noIndex: true,
  });

  return (
    <section className="mx-auto flex min-h-[65vh] max-w-2xl flex-col items-center justify-center px-4 pt-32 pb-20 text-center sm:px-6">
      <span className="font-mono text-xs font-semibold tracking-widest text-accent uppercase">
        404 — Page Not Found
      </span>
      <h1 className="mt-3 font-display text-4xl font-extrabold text-ink sm:text-5xl">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-4 text-base text-ink-secondary">
        {/* Original: The link may be outdated or the route was moved. Head back to the main portfolio to explore John Mfula&apos;s work and services. */}
        The link may be outdated or the route was moved. Head back to the main portfolio
        to explore John Mfula&apos;s engineering work and technical articles.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-ink transition hover:bg-emerald-300"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Homepage
      </Link>
    </section>
  );
}
