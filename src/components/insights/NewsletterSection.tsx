import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Mail, Send } from 'lucide-react';
import { SITE_META } from '@/data/portfolioData';
import { trackEvent } from '@/utils/analytics';

const NEWSLETTER_ENDPOINT = (
  import.meta.env.VITE_NEWSLETTER_ENDPOINT as string | undefined
)?.trim();

const EMAIL_GATEWAY =
  (import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string | undefined)?.trim() ||
  'https://email-gateway.rains.toolzm.com/api/send/otp/mail';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Basic honeypot spam check
    if (honeypot.trim().length > 0) {
      return;
    }

    const cleanEmail = email.trim();
    if (!EMAIL_REGEX.test(cleanEmail)) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }

    if (!consent) {
      setStatus('error');
      setMessage('Please confirm your consent to receive Engineering Insights updates.');
      return;
    }

    try {
      setStatus('submitting');
      setMessage('');

      if (NEWSLETTER_ENDPOINT) {
        const res = await fetch(NEWSLETTER_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ email: cleanEmail, consent: true, source: 'engineering-insights' }),
        });
        if (!res.ok) throw new Error('Newsletter submission failed');
      } else {
        // Delivers a real subscription request to John's verified email gateway
        await fetch(EMAIL_GATEWAY, {
          method: 'POST',
          mode: 'no-cors',
          body: new URLSearchParams({
            subject: 'Engineering Insights — New Newsletter Subscription Request',
            from: cleanEmail,
            to: SITE_META.email,
            senders_name: 'Engineering Insights Reader',
            body: `Newsletter Subscription Request\n\nSubscriber Email: ${cleanEmail}\nConsent Confirmed: Yes\nSource: https://johnmfula.com/insights/`,
          }),
        });
      }

      trackEvent('newsletter_subscribe', {
        method: NEWSLETTER_ENDPOINT ? 'provider' : 'email_gateway',
      });
      setStatus('success');
      setMessage(
        'Subscription request received! You will receive new Engineering Insights guides and tutorials when published.'
      );
      setEmail('');
      setConsent(false);
    } catch {
      setStatus('error');
      setMessage(
        `Could not process your request right now. Please try again or email ${SITE_META.email}.`
      );
    }
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="rounded-3xl border border-slate-800 bg-gradient-to-br from-[#0b1528] via-[#0f1f3a] to-[#0c172b] p-7 text-white shadow-xl sm:p-10"
    >
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/15 px-3 py-1 font-mono text-xs font-semibold text-sky-300 uppercase">
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            Publication Dispatch
          </div>
          <h2
            id="newsletter-heading"
            className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            Stay Ahead with Engineering Insights.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Receive practical software engineering tutorials, business technology insights
            and automation strategies directly in your inbox.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 lg:col-span-6" noValidate>
          {/* Honeypot field hidden from human readers */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="newsletter-website">Leave empty</label>
            <input
              id="newsletter-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              autoComplete="email"
              placeholder="Enter your work or personal email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-sky-400 focus:outline-none"
            />
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:opacity-60"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              {status === 'submitting' ? 'Subscribing...' : 'Subscribe'}
            </button>
          </div>

          <label className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-600 bg-slate-900 text-blue-600 focus:ring-blue-500"
            />
            <span>
              I agree to receive Engineering Insights articles and technology updates by
              email. You can opt out at any time. Read our{' '}
              <Link
                to="/privacy-policy/"
                className="font-medium text-sky-300 underline hover:text-white"
              >
                Privacy Policy
              </Link>
              .
            </span>
          </label>

          {message && (
            <div
              role="status"
              aria-live="polite"
              className={`flex items-start gap-2 rounded-xl border px-4 py-3 text-xs sm:text-sm ${
                status === 'error'
                  ? 'border-rose-400/40 bg-rose-500/15 text-rose-100'
                  : 'border-emerald-400/40 bg-emerald-500/15 text-emerald-100'
              }`}
            >
              {status === 'success' && (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
              )}
              <span>{message}</span>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
