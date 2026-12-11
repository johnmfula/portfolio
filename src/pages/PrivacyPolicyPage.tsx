import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SITE_META } from '@/data/portfolioData';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

export function PrivacyPolicyPage() {
  useDocumentMeta({
    title: 'Privacy Policy | John Mfula — Engineering Insights',
    // Original commercial description:
    // description:
    //   'How johnmfula.com and Engineering Insights handle contact enquiries, consultation requests, newsletter subscriptions, and basic website analytics.',
    description:
      'How johnmfula.com and Engineering Insights handle contact enquiries, newsletter subscriptions, and basic website analytics.',
    canonicalPath: '/privacy-policy/',
  });

  return (
    <article className="bg-slate-50 pt-28 pb-20 text-slate-900 sm:pt-36">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/insights/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Engineering Insights
        </Link>

        <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-7 shadow-xs sm:p-10">
          <p className="font-mono text-xs font-bold tracking-wider text-blue-700 uppercase">
            Legal &amp; Data Protection
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-slate-900">
            Privacy Policy
          </h1>
          <p className="mt-2 font-mono text-xs text-slate-500">
            Last updated: 2026-12-07 · Website: https://johnmfula.com/
          </p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700 sm:text-base">
            <section>
              <h2 className="font-display text-lg font-bold text-slate-900">
                1. Information You Voluntarily Provide
              </h2>
              {/* Original commercial wording:
              <p className="mt-2">
                When you submit a contact enquiry, software consultation form, project
                brief, or Engineering Insights newsletter subscription request, we only
                collect the information you explicitly enter (such as your name, company
                name, email address, WhatsApp number, and project details). We use this
                information solely to respond to your enquiry or deliver requested updates.
              </p>
              */}
              <p className="mt-2">
                When you submit a contact message or Engineering Insights newsletter
                subscription request, we only collect the information you explicitly enter
                (such as your name, email address, and message). We use this information
                solely to respond to your message or deliver requested updates.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-slate-900">
                2. Website Analytics
              </h2>
              {/* Original commercial wording:
              <p className="mt-2">
                This website uses Google Analytics 4 (GA4) to understand aggregate page
                views, article readership, and navigation trends so we can improve our
                content and services. We do not send personally identifiable contact form
                fields (such as your name, email, or message text) to analytics events.
              </p>
              */}
              <p className="mt-2">
                This website uses Google Analytics 4 (GA4) to understand aggregate page
                views, article readership, and navigation trends so we can improve our
                content. We do not send personally identifiable contact form fields (such
                as your name, email, or message text) to analytics events.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-slate-900">
                3. Third-Party Communication Channels
              </h2>
              <p className="mt-2">
                Form submissions are transmitted to our configured email gateway so John
                Mfula can receive and reply to your enquiry by email. Choosing to initiate
                a conversation on WhatsApp or LinkedIn is governed by those respective
                platforms&apos; privacy policies.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-slate-900">
                4. Data Retention, Opt-Out &amp; Contact
              </h2>
              <p className="mt-2">
                We do not sell, rent, or trade your personal information to third parties.
                To unsubscribe from Engineering Insights updates or request deletion of
                previous enquiry correspondence, email{' '}
                <a
                  href={`mailto:${SITE_META.email}`}
                  className="font-semibold text-blue-700 underline"
                >
                  {SITE_META.email}
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </div>
    </article>
  );
}
