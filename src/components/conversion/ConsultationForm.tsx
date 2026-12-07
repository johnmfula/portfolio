import { useState, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { SITE_META } from '@/data/portfolioData';
import { buildWhatsAppUrl, trackEvent } from '@/utils/analytics';

const EMAIL_GATEWAY =
  (import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string | undefined)?.trim() ||
  'https://email-gateway.rains.toolzm.com/api/send/otp/mail';

const SERVICE_OPTIONS = [
  'Custom ERP Development',
  'Inventory Management System',
  'Sales Management System',
  'HR & Payroll Automation',
  'CRM Development',
  'Business Process Automation',
  'Reporting & Analytics',
  'Custom Business Application',
  'Other',
];

const BUDGET_OPTIONS = {
  ZMW: [
    'Under ZMW 25,000',
    'ZMW 25,000 – ZMW 60,000',
    'ZMW 60,000 – ZMW 150,000',
    'ZMW 150,000 – ZMW 350,000',
    'ZMW 350,000+',
    'Custom / Not Yet Defined',
  ],
  USD: [
    'Under USD 1,500',
    'USD 1,500 – USD 4,000',
    'USD 4,000 – USD 10,000',
    'USD 10,000 – USD 25,000',
    'USD 25,000+',
    'Custom / Not Yet Defined',
  ],
} as const;

const TIMELINES = [
  'Urgent (within 1 month)',
  '1 – 3 months',
  '3 – 6 months',
  '6+ months / Phased rollout',
  'Exploring options / Advisory first',
];

const CONTACT_METHODS = ['WhatsApp', 'Email', 'Phone Call'];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ConsultationFormProps {
  defaultService?: string;
}

export function ConsultationForm({ defaultService }: ConsultationFormProps) {
  const [currency, setCurrency] = useState<'ZMW' | 'USD'>('ZMW');
  const [form, setForm] = useState({
    fullName: '',
    company: '',
    email: '',
    whatsapp: '',
    industry: '',
    service: defaultService || SERVICE_OPTIONS[0],
    currentChallenge: '',
    projectDescription: '',
    budget: BUDGET_OPTIONS.ZMW[1] as string,
    customBudget: '',
    timeline: TIMELINES[1],
    preferredContact: CONTACT_METHODS[0],
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleCurrencySwitch = (next: 'ZMW' | 'USD') => {
    setCurrency(next);
    setForm((prev) => ({
      ...prev,
      budget: BUDGET_OPTIONS[next][1],
    }));
  };

  const formattedSummary = () => {
    const budgetText =
      form.budget.startsWith('Custom') && form.customBudget.trim()
        ? `${currency} ${form.customBudget.trim()} (Custom)`
        : `${form.budget} (${currency})`;

    return [
      'SOFTWARE CONSULTATION REQUEST',
      '=============================',
      `Full Name: ${form.fullName.trim()}`,
      `Company / Organisation: ${form.company.trim() || 'Not specified'}`,
      `Email: ${form.email.trim()}`,
      `WhatsApp Number: ${form.whatsapp.trim() || 'Not provided'}`,
      `Industry: ${form.industry.trim() || 'Not specified'}`,
      `Service Required: ${form.service}`,
      `Estimated Budget: ${budgetText}`,
      `Project Timeline: ${form.timeline}`,
      `Preferred Contact Method: ${form.preferredContact}`,
      '',
      'Current Business Challenge:',
      form.currentChallenge.trim() || 'Not specified',
      '',
      'Brief Project Description:',
      form.projectDescription.trim(),
    ].join('\n');
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.fullName.trim() || !form.email.trim() || !form.projectDescription.trim()) {
      setStatus('error');
      setFeedback('Please complete your full name, email address, and brief project description.');
      return;
    }

    if (!EMAIL_PATTERN.test(form.email.trim())) {
      setStatus('error');
      setFeedback('Please provide a valid email address.');
      return;
    }

    try {
      setStatus('submitting');
      setFeedback('');

      await fetch(EMAIL_GATEWAY, {
        method: 'POST',
        mode: 'no-cors',
        body: new URLSearchParams({
          subject: `Software Consultation — ${form.service} (${form.company.trim() || form.fullName.trim()})`,
          from: form.email.trim(),
          to: SITE_META.email,
          senders_name: form.fullName.trim(),
          body: formattedSummary(),
        }),
      });

      trackEvent('consultation_cta_click', {
        source: 'consultation_form_submit',
        service: form.service,
        currency,
      });

      setStatus('sent');
      setFeedback(
        'Your consultation request has been submitted! John Mfula will review your requirements and follow up via your preferred contact method.'
      );
      setForm({
        fullName: '',
        company: '',
        email: '',
        whatsapp: '',
        industry: '',
        service: SERVICE_OPTIONS[0],
        currentChallenge: '',
        projectDescription: '',
        budget: BUDGET_OPTIONS[currency][1],
        customBudget: '',
        timeline: TIMELINES[1],
        preferredContact: CONTACT_METHODS[0],
      });
    } catch {
      setStatus('error');
      setFeedback(
        `Could not submit right now. You can send your enquiry directly via WhatsApp or email ${SITE_META.email}.`
      );
    }
  };

  const whatsappQuickUrl = buildWhatsAppUrl(
    SITE_META.phoneHref,
    form.fullName.trim()
      ? `Hello John, I am ${form.fullName.trim()}${
          form.company.trim() ? ` from ${form.company.trim()}` : ''
        } and I would like to request a consultation regarding ${form.service}.`
      : 'Hello John, I would like to request a software development and automation consultation for my organisation.'
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="block text-xs font-bold tracking-wide text-slate-700 uppercase">
            Full Name <span className="text-blue-700">*</span>
          </label>
          <input
            id="c-name"
            type="text"
            required
            autoComplete="name"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="e.g., Mwansa Banda"
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="c-company" className="block text-xs font-bold tracking-wide text-slate-700 uppercase">
            Company / Organisation
          </label>
          <input
            id="c-company"
            type="text"
            autoComplete="organization"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            placeholder="Your business or institution name"
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="c-email" className="block text-xs font-bold tracking-wide text-slate-700 uppercase">
            Email Address <span className="text-blue-700">*</span>
          </label>
          <input
            id="c-email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="name@company.com"
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="c-whatsapp" className="block text-xs font-bold tracking-wide text-slate-700 uppercase">
            WhatsApp Number
          </label>
          <input
            id="c-whatsapp"
            type="tel"
            autoComplete="tel"
            value={form.whatsapp}
            onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
            placeholder="+260 9XX XXX XXX"
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="c-industry" className="block text-xs font-bold tracking-wide text-slate-700 uppercase">
            Industry
          </label>
          <input
            id="c-industry"
            type="text"
            value={form.industry}
            onChange={(e) => setForm({ ...form, industry: e.target.value })}
            placeholder="e.g., Retail, Wholesale, Education, Finance, Logistics"
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="c-service" className="block text-xs font-bold tracking-wide text-slate-700 uppercase">
            Service Required
          </label>
          <select
            id="c-service"
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Budget with ZMW / USD Toggle */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label htmlFor="c-budget" className="text-xs font-bold tracking-wide text-slate-700 uppercase">
            Estimated Budget Range
          </label>
          <div className="inline-flex rounded-lg border border-slate-300 bg-white p-0.5 text-xs font-semibold">
            {(['ZMW', 'USD'] as const).map((curr) => (
              <button
                key={curr}
                type="button"
                onClick={() => handleCurrencySwitch(curr)}
                className={`rounded-md px-3 py-1 transition ${
                  currency === curr
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {curr}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <select
            id="c-budget"
            value={form.budget}
            onChange={(e) => setForm({ ...form, budget: e.target.value })}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          >
            {BUDGET_OPTIONS[currency].map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>

          {form.budget.startsWith('Custom') && (
            <input
              type="text"
              aria-label="Custom budget amount"
              value={form.customBudget}
              onChange={(e) => setForm({ ...form, customBudget: e.target.value })}
              placeholder={`Enter custom budget in ${currency}`}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-timeline" className="block text-xs font-bold tracking-wide text-slate-700 uppercase">
            Project Timeline
          </label>
          <select
            id="c-timeline"
            value={form.timeline}
            onChange={(e) => setForm({ ...form, timeline: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          >
            {TIMELINES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <span className="block text-xs font-bold tracking-wide text-slate-700 uppercase">
            Preferred Contact Method
          </span>
          <div className="mt-2 flex flex-wrap gap-2">
            {CONTACT_METHODS.map((method) => {
              const active = form.preferredContact === method;
              return (
                <button
                  key={method}
                  type="button"
                  onClick={() => setForm({ ...form, preferredContact: method })}
                  className={`rounded-xl border px-4 py-2 text-xs font-semibold transition ${
                    active
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-blue-400'
                  }`}
                >
                  {method}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="c-challenge" className="block text-xs font-bold tracking-wide text-slate-700 uppercase">
          Current Business Challenge
        </label>
        <input
          id="c-challenge"
          type="text"
          value={form.currentChallenge}
          onChange={(e) => setForm({ ...form, currentChallenge: e.target.value })}
          placeholder="e.g., Disconnected Excel sheets causing stock discrepancies and slow monthly reports"
          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="c-desc" className="block text-xs font-bold tracking-wide text-slate-700 uppercase">
          Brief Project Description <span className="text-blue-700">*</span>
        </label>
        <textarea
          id="c-desc"
          rows={4}
          required
          value={form.projectDescription}
          onChange={(e) => setForm({ ...form, projectDescription: e.target.value })}
          placeholder="Describe your team size, workflows you want to digitise, existing tools, and key goals..."
          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
        />
      </div>

      {feedback && (
        <div
          role="status"
          aria-live="polite"
          className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
            status === 'error'
              ? 'border-rose-300 bg-rose-50 text-rose-800'
              : 'border-emerald-300 bg-emerald-50 text-emerald-900'
          }`}
        >
          {status === 'sent' && (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
          )}
          <span>{feedback}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          {status === 'submitting' ? 'Submitting Request...' : 'Request Software Consultation'}
        </button>

        <a
          href={whatsappQuickUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('whatsapp_click', { source: 'consultation_form' })}
          className="inline-flex items-center gap-2 rounded-full border border-emerald-600/35 bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-100"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Discuss on WhatsApp
        </a>
      </div>
    </form>
  );
}
