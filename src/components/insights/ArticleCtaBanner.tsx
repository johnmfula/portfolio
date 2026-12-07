import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { SITE_META } from '@/data/portfolioData';
import { buildWhatsAppUrl, trackEvent } from '@/utils/analytics';

interface ArticleCtaBannerProps {
  headline: string;
  description: string;
  serviceSlug: string;
  buttonLabel?: string;
  whatsappMessage: string;
  sourceLabel: string;
}

export function ArticleCtaBanner({
  headline,
  description,
  serviceSlug,
  buttonLabel = 'Request a Consultation',
  whatsappMessage,
  sourceLabel,
}: ArticleCtaBannerProps) {
  const whatsappHref = buildWhatsAppUrl(SITE_META.phoneHref, whatsappMessage);

  return (
    <aside className="my-10 rounded-2xl border border-blue-200 bg-gradient-to-br from-slate-900 via-[#0f1f3a] to-slate-900 p-6 text-white shadow-lg sm:p-8">
      <p className="font-mono text-[11px] font-semibold tracking-wider text-sky-400 uppercase">
        Custom Software &amp; Consulting
      </p>
      <h3 className="mt-2 font-display text-xl font-bold text-white sm:text-2xl">
        {headline}
      </h3>
      <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
        {description}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Link
          to="/consultation/"
          onClick={() =>
            trackEvent('consultation_cta_click', { source: sourceLabel, target: 'consultation' })
          }
          className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-blue-500"
        >
          {buttonLabel}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('whatsapp_click', { source: sourceLabel })}
          className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-5 py-2.5 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-500/25"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Chat on WhatsApp
        </a>

        <Link
          to={`/services/${serviceSlug}/`}
          className="inline-flex items-center gap-1 px-2 py-2 text-xs font-semibold text-sky-300 underline-offset-4 transition hover:text-white hover:underline"
        >
          View Service Details →
        </Link>
      </div>
    </aside>
  );
}
