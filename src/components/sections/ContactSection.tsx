import { useState, type FormEvent } from 'react';
// Uncomment Link and SERVICES_LIST when restoring Consultation Hub shortcut & Service Area dropdown:
// import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Copy,
  Facebook,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { /* SERVICES_LIST, */ SITE_META } from '@/data/portfolioData';
import { buildWhatsAppUrl, trackEvent } from '@/utils/analytics';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/ui/Reveal';

interface ContactFormState {
  name: string;
  email: string;
  service: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: ContactFormState = {
  name: '',
  email: '',
  service: 'Web Development',
  subject: '',
  message: '',
};

const DEFAULT_EMAIL_GATEWAY = 'https://email-gateway.rains.toolzm.com/api/send/otp/mail';
const EMAIL_RECIPIENT = 'mfulajohn360@gmail.com';
const FORM_ENDPOINT =
  (import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string | undefined)?.trim() ||
  DEFAULT_EMAIL_GATEWAY;
const USE_CORS_JSON = import.meta.env.VITE_EMAIL_GATEWAY_CORS === 'true';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | 'draft' | null>(null);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle');
  const [feedback, setFeedback] = useState<string>('');

  const handleCopy = async (text: string, field: 'email' | 'phone' | 'draft') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const buildFormattedBrief = () => {
    return [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      // Temporarily disabled commercial service field:
      // `Service Area: ${form.service}`,
      ...(form.subject.trim() ? [`Subject: ${form.subject.trim()}`] : []),
      '',
      form.message.trim(),
    ].join('\n');
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedSubject = form.subject.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus('error');
      // Original: setFeedback('Please fill in your name, email address, and project message.');
      setFeedback('Please fill in your name, email address, and message.');
      return;
    }

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setStatus('error');
      setFeedback('Please enter a valid email address so I can reply to you.');
      return;
    }

    const payload = {
      subject: trimmedSubject
        ? `Portfolio Website — ${trimmedSubject}`
        // Original: : `Portfolio Website — ${form.service}`,
        : 'Portfolio Website — General Contact',
      from: trimmedEmail,
      to: EMAIL_RECIPIENT,
      senders_name: trimmedName,
      body: buildFormattedBrief(),
    };

    try {
      setStatus('submitting');
      setFeedback('');

      if (USE_CORS_JSON) {
        const response = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
      } else {
        // Use a CORS-safelisted form-urlencoded POST (no OPTIONS preflight)
        // so browser submissions from GitHub Pages succeed even when the
        // remote gateway has not yet enabled Access-Control-Allow-Origin.
        await fetch(FORM_ENDPOINT, {
          method: 'POST',
          mode: 'no-cors',
          body: new URLSearchParams(payload),
        });
      }

      setStatus('sent');
      setFeedback('Thank you! Your message has been sent. I will get back to you shortly.');
      setForm(INITIAL_FORM);
    } catch {
      setStatus('error');
      setFeedback(
        `We could not send your message right now. Please try again or email me directly at ${EMAIL_RECIPIENT}.`
      );
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative border-t border-white/[0.06] bg-canvas-elevated/40 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get in Touch"
          // Original commercial heading & description:
          // title="Let's Discuss Your Next Project"
          // description="Have a custom software project, fintech integration, mobile app, or technical challenge in mind? Reach out directly or compose a structured inquiry below."
          title="Connect Directly"
          description="Reach out directly via email, phone, or social channels, or send a message using the form below."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: Direct Contact Channels */}
          <Reveal className="space-y-5 lg:col-span-5">
            <div className="glass-panel rounded-2xl p-6 sm:p-7">
              {/* Temporarily disabled commercial availability pill:
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                {SITE_META.availability}
              </div>
              */}

              <h3 className="font-display text-2xl font-bold text-ink">
                Direct Contact
              </h3>
              {/* Original commercial availability text:
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Available for freelance engagements, software consultancy, full-stack
                product builds, and academic project mentorship.
              </p>
              */}
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Feel free to connect regarding software engineering, technical articles,
                or professional networking.
              </p>

              <div className="mt-6 space-y-3.5">
                {/* Email */}
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <a
                    href={`mailto:${SITE_META.email}`}
                    className="flex min-w-0 items-center gap-3.5"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-accent/25 bg-accent/10 text-accent">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[11px] text-ink-muted uppercase">
                        Email
                      </span>
                      <span className="block truncate text-sm font-semibold text-ink transition hover:text-accent">
                        {SITE_META.email}
                      </span>
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(SITE_META.email, 'email')}
                    aria-label="Copy email address"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-ink-secondary transition hover:border-accent/40 hover:text-accent"
                  >
                    {copiedField === 'email' ? (
                      <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {/* Phone */}
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <a
                    href={`tel:${SITE_META.phoneHref}`}
                    className="flex min-w-0 items-center gap-3.5"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-accent/25 bg-accent/10 text-accent">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[11px] text-ink-muted uppercase">
                        Phone
                      </span>
                      <span className="block text-sm font-semibold text-ink transition hover:text-accent">
                        {SITE_META.phoneDisplay}
                      </span>
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(SITE_META.phoneDisplay, 'phone')}
                    aria-label="Copy phone number"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-ink-secondary transition hover:border-accent/40 hover:text-accent"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {/* WhatsApp Direct */}
                <a
                  href={buildWhatsAppUrl(
                    SITE_META.phoneHref,
                    // Original commercial message:
                    // 'Hello John, I visited johnmfula.com and would like to discuss a software development or automation project.'
                    'Hello John, I visited johnmfula.com and would like to connect.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { source: 'contact_section' })}
                  className="flex items-center justify-between gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 transition hover:border-emerald-400 hover:bg-emerald-500/15"
                >
                  <span className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-emerald-400/35 bg-emerald-500/20 text-emerald-300">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-mono text-[11px] text-emerald-300 uppercase">
                        WhatsApp Quick Chat
                      </span>
                      <span className="block text-sm font-semibold text-ink">
                        Message {SITE_META.phoneDisplay}
                      </span>
                    </span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                </a>

                {/* Consultation Hub Shortcut — temporarily disabled commercial link
                <Link
                  to="/consultation/"
                  onClick={() =>
                    trackEvent('consultation_cta_click', { source: 'contact_section' })
                  }
                  className="flex items-center justify-between gap-3 rounded-xl border border-accent/25 bg-accent/10 p-4 transition hover:border-accent hover:bg-accent/15"
                >
                  <span>
                    <span className="block font-mono text-[11px] text-accent uppercase">
                      Need Scoping &amp; Planning?
                    </span>
                    <span className="block text-sm font-semibold text-ink">
                      Open Consultation Hub, Brief Generator &amp; Estimator
                    </span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                </Link>
                */}

                {/* Location */}
                <div className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-accent/25 bg-accent/10 text-accent">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block font-mono text-[11px] text-ink-muted uppercase">
                      Location
                    </span>
                    <span className="block text-sm font-semibold text-ink">
                      {SITE_META.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="font-mono text-[11px] tracking-wider text-ink-muted uppercase">
                  Connect Online
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  <a
                    href={SITE_META.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-ink-secondary transition hover:border-accent/40 hover:text-accent"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    LinkedIn
                  </a>
                  <a
                    href={SITE_META.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-ink-secondary transition hover:border-accent/40 hover:text-accent"
                  >
                    <Facebook className="h-4 w-4" aria-hidden="true" />
                    Facebook
                  </a>
                  <a
                    href={SITE_META.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-ink-secondary transition hover:border-accent/40 hover:text-accent"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    GitHub
                  </a>
                  <a
                    href={SITE_META.social.credly}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-ink-secondary transition hover:border-accent/40 hover:text-accent"
                  >
                    <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                    Credly
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Static-Compatible Contact Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="glass-panel rounded-2xl p-6 sm:p-8">
              {/* Original commercial form heading:
              <h3 className="font-display text-xl font-bold text-ink">
                Send a Project Inquiry
              </h3>
              <p className="mt-1.5 text-sm text-ink-muted">
                Share a quick overview of your project, timeline, or question.
              </p>
              */}
              <h3 className="font-display text-xl font-bold text-ink">
                Send a Message
              </h3>
              <p className="mt-1.5 text-sm text-ink-muted">
                Have a question or want to connect? Send a message below.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold tracking-wide text-ink-secondary uppercase"
                    >
                      Full Name <span className="text-accent">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="mt-2 w-full rounded-xl border border-white/12 bg-canvas/80 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 transition focus:border-accent focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold tracking-wide text-ink-secondary uppercase"
                    >
                      Email Address <span className="text-accent">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@company.com"
                      className="mt-2 w-full rounded-xl border border-white/12 bg-canvas/80 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 transition focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>

                {/* Original 2-column grid with Service Area dropdown: <div className="grid gap-5 sm:grid-cols-2"> */}
                <div>
                  {/* Temporarily disabled commercial Service Area dropdown:
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-semibold tracking-wide text-ink-secondary uppercase"
                    >
                      Service Area
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="mt-2 w-full rounded-xl border border-white/12 bg-canvas/80 px-4 py-3 text-sm text-ink transition focus:border-accent focus:outline-none"
                    >
                      {SERVICES_LIST.map((service) => (
                        <option key={service.slug} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                      <option value="Software Consultancy / Other">
                        Software Consultancy / Other
                      </option>
                    </select>
                  </div>
                  */}
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold tracking-wide text-ink-secondary uppercase"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      // Original placeholder: placeholder="e.g., Payment API Integration"
                      placeholder="e.g., Technical question or networking"
                      className="mt-2 w-full rounded-xl border border-white/12 bg-canvas/80 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 transition focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold tracking-wide text-ink-secondary uppercase"
                  >
                    {/* Original label: Project Details */}
                    Message <span className="text-accent">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    // Original placeholder: placeholder="Tell me about what you're building, key requirements, and your ideal timeline..."
                    placeholder="Write your message here..."
                    className="mt-2 w-full resize-y rounded-xl border border-white/12 bg-canvas/80 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 transition focus:border-accent focus:outline-none"
                  />
                </div>

                {feedback && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`rounded-xl border px-4 py-3 text-sm ${
                      status === 'error'
                        ? 'border-rose-500/35 bg-rose-500/10 text-rose-200'
                        : 'border-accent/35 bg-accent/10 text-emerald-100'
                    }`}
                  >
                    {feedback}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-ink shadow-md shadow-accent/20 transition hover:bg-emerald-300 disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    {status === 'submitting' ? 'Sending...' : 'Send Message'}
                  </button>

                  {form.message.trim().length > 0 && (
                    <button
                      type="button"
                      onClick={() => handleCopy(buildFormattedBrief(), 'draft')}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-3 text-xs font-semibold text-ink-secondary transition hover:border-accent/40 hover:text-ink"
                    >
                      {copiedField === 'draft' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                          {/* Original: Brief Copied */}
                          Message Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          {/* Original: Copy Brief */}
                          Copy Message
                        </>
                      )}
                    </button>
                  )}
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
