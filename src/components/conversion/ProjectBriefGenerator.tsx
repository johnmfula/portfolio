import { useMemo, useState } from 'react';
import { Check, Copy, Download, MessageCircle, Send } from 'lucide-react';
import { SITE_META } from '@/data/portfolioData';
import { buildWhatsAppUrl, trackEvent } from '@/utils/analytics';

const EMAIL_GATEWAY =
  (import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string | undefined)?.trim() ||
  'https://email-gateway.rains.toolzm.com/api/send/otp/mail';

const MODULE_CHOICES = [
  'Core ERP & Multi-Branch Operations',
  'Inventory & Warehouse Control',
  'Sales, POS & Invoicing',
  'Customer Relationship Management (CRM)',
  'HR, Leave & Payroll Automation',
  'Procurement & Approval Workflows',
  'Finance & Expense Tracking',
  'Executive Reporting & Analytics',
  'Client / Student / Staff Self-Service Portal',
];

const INTEGRATION_CHOICES = [
  'Accounting Software Export',
  'Payment Gateways / Mobile Money',
  'Core Banking / Switch APIs',
  'Email & WhatsApp Notifications',
  'Legacy Spreadsheets / CSV Migration',
  'Standalone (No external integrations yet)',
];

export function ProjectBriefGenerator() {
  const [businessType, setBusinessType] = useState('Retail / Wholesale Distribution');
  const [userCount, setUserCount] = useState('11 – 50 staff users');
  const [existingProcesses, setExistingProcesses] = useState(
    'Excel spreadsheets, WhatsApp approvals, and standalone accounting files'
  );
  const [mainChallenges, setMainChallenges] = useState('');
  const [selectedModules, setSelectedModules] = useState<string[]>([
    'Inventory & Warehouse Control',
    'Sales, POS & Invoicing',
    'Executive Reporting & Analytics',
  ]);
  const [selectedIntegrations, setSelectedIntegrations] = useState<string[]>([
    'Email & WhatsApp Notifications',
  ]);
  const [desiredOutcome, setDesiredOutcome] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');

  const [copied, setCopied] = useState(false);
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle');
  const [submitNotice, setSubmitNotice] = useState('');

  const toggleItem = (list: string[], setter: (v: string[]) => void, item: string) => {
    setter(list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);
  };

  const generatedBrief = useMemo(() => {
    return [
      'PROJECT REQUIREMENTS BRIEF (PRELIMINARY — NOT A FORMAL QUOTATION)',
      '=================================================================',
      `Prepared By: ${contactName.trim() || '[Your Name]'} (${contactEmail.trim() || '[Your Email]'})`,
      `Business / Organisation Type: ${businessType}`,
      `Estimated User Count: ${userCount}`,
      '',
      '1. Existing Processes & Tools:',
      existingProcesses.trim() || 'Not specified',
      '',
      '2. Primary Operational Challenges:',
      mainChallenges.trim() || 'To be refined during discovery consultation',
      '',
      '3. Required Software Modules:',
      ...(selectedModules.length > 0
        ? selectedModules.map((m) => `   - ${m}`)
        : ['   - To be defined']),
      '',
      '4. Existing Systems & Integrations:',
      ...(selectedIntegrations.length > 0
        ? selectedIntegrations.map((i) => `   - ${i}`)
        : ['   - None selected']),
      '',
      '5. Desired Project Outcome:',
      desiredOutcome.trim() || 'Centralised, reliable operations with real-time reporting',
      '',
      'Note: This structured brief outlines initial business requirements for technical discovery. Formal scope, architecture, timeline, and quotation are prepared after requirements review.',
    ].join('\n');
  }, [
    businessType,
    contactEmail,
    contactName,
    desiredOutcome,
    existingProcesses,
    mainChallenges,
    selectedIntegrations,
    selectedModules,
    userCount,
  ]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedBrief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleDownload = () => {
    const blob = new Blob([generatedBrief], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'software-project-requirements-brief.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSendBrief = async () => {
    if (!contactName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim())) {
      setSubmitState('error');
      setSubmitNotice('Please enter your name and a valid email address before submitting the brief.');
      return;
    }

    try {
      setSubmitState('submitting');
      setSubmitNotice('');
      await fetch(EMAIL_GATEWAY, {
        method: 'POST',
        mode: 'no-cors',
        body: new URLSearchParams({
          subject: `Project Requirements Brief — ${businessType} (${contactName.trim()})`,
          from: contactEmail.trim(),
          to: SITE_META.email,
          senders_name: contactName.trim(),
          body: generatedBrief,
        }),
      });
      trackEvent('project_brief_submit', {
        business_type: businessType,
        module_count: selectedModules.length,
      });
      setSubmitState('sent');
      setSubmitNotice(
        'Project brief submitted! John Mfula will review your requirements and follow up with next steps.'
      );
    } catch {
      setSubmitState('error');
      setSubmitNotice(`Could not send automatically. Copy or download the brief and email ${SITE_META.email}.`);
    }
  };

  const whatsappBriefUrl = buildWhatsAppUrl(
    SITE_META.phoneHref,
    `Hello John, I generated a software project brief for a ${businessType} organisation (${userCount}) covering ${selectedModules.join(', ')}. I would like to schedule a discovery call.`
  );

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Builder Inputs */}
      <div className="space-y-6 lg:col-span-7">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="pb-biz" className="block text-xs font-bold text-slate-700 uppercase">
              Type of Business
            </label>
            <select
              id="pb-biz"
              value={businessType}
              onChange={(e) => setBusinessType(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900"
            >
              <option>Retail / Wholesale Distribution</option>
              <option>School / Educational Institution</option>
              <option>Financial Services / Microfinance / Fintech</option>
              <option>Professional Services / Consultancy</option>
              <option>Logistics / Supply Chain / Manufacturing</option>
              <option>Startup / SaaS Product</option>
              <option>Corporate / NGO / Public Institution</option>
            </select>
          </div>

          <div>
            <label htmlFor="pb-users" className="block text-xs font-bold text-slate-700 uppercase">
              Number of Users
            </label>
            <select
              id="pb-users"
              value={userCount}
              onChange={(e) => setUserCount(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900"
            >
              <option>1 – 10 staff users</option>
              <option>11 – 50 staff users</option>
              <option>51 – 200 staff users</option>
              <option>200+ users / multi-branch or public portal</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="pb-existing" className="block text-xs font-bold text-slate-700 uppercase">
            Existing Business Processes &amp; Tools
          </label>
          <input
            id="pb-existing"
            type="text"
            value={existingProcesses}
            onChange={(e) => setExistingProcesses(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900"
          />
        </div>

        <div>
          <label htmlFor="pb-challenges" className="block text-xs font-bold text-slate-700 uppercase">
            Main Operational Challenges
          </label>
          <textarea
            id="pb-challenges"
            rows={2}
            value={mainChallenges}
            onChange={(e) => setMainChallenges(e.target.value)}
            placeholder="e.g., Delayed branch stock counts, manual leave approvals, duplicate invoices..."
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900"
          />
        </div>

        <div>
          <span className="block text-xs font-bold text-slate-700 uppercase">
            Required Software Modules
          </span>
          <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
            {MODULE_CHOICES.map((mod) => {
              const checked = selectedModules.includes(mod);
              return (
                <label
                  key={mod}
                  className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition ${
                    checked
                      ? 'border-blue-600 bg-blue-50 text-blue-900'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleItem(selectedModules, setSelectedModules, mod)}
                    className="h-4 w-4 rounded border-slate-300 text-blue-600"
                  />
                  <span>{mod}</span>
                </label>
              );
            })}
          </div>
        </div>

        <div>
          <span className="block text-xs font-bold text-slate-700 uppercase">
            Existing Systems to Integrate
          </span>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {INTEGRATION_CHOICES.map((intg) => {
              const active = selectedIntegrations.includes(intg);
              return (
                <button
                  key={intg}
                  type="button"
                  onClick={() => toggleItem(selectedIntegrations, setSelectedIntegrations, intg)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-blue-400'
                  }`}
                >
                  {intg}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label htmlFor="pb-outcome" className="block text-xs font-bold text-slate-700 uppercase">
            Desired Project Outcome
          </label>
          <input
            id="pb-outcome"
            type="text"
            value={desiredOutcome}
            onChange={(e) => setDesiredOutcome(e.target.value)}
            placeholder="e.g., Real-time stock visibility across 3 branches and same-day invoicing"
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900"
          />
        </div>

        <div className="grid gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2">
          <div>
            <label htmlFor="pb-name" className="block text-xs font-bold text-slate-700 uppercase">
              Your Name
            </label>
            <input
              id="pb-name"
              type="text"
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              placeholder="Full name"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
            />
          </div>
          <div>
            <label htmlFor="pb-email" className="block text-xs font-bold text-slate-700 uppercase">
              Your Email
            </label>
            <input
              id="pb-email"
              type="email"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              placeholder="you@company.com"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
            />
          </div>
        </div>
      </div>

      {/* Live Generated Brief Preview */}
      <div className="flex flex-col lg:col-span-5">
        <div className="flex flex-1 flex-col rounded-2xl border border-slate-800 bg-[#0b1528] p-5 text-white shadow-lg">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="font-mono text-xs font-semibold text-sky-400 uppercase">
              Live Structured Project Brief
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-medium text-slate-200 hover:border-sky-400"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-medium text-slate-200 hover:border-sky-400"
              >
                <Download className="h-3.5 w-3.5" />
                .txt
              </button>
            </div>
          </div>

          <pre className="mt-4 flex-1 overflow-auto rounded-xl bg-slate-950/70 p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-slate-200">
            {generatedBrief}
          </pre>

          {submitNotice && (
            <div
              role="status"
              className={`mt-4 rounded-xl border px-3.5 py-2.5 text-xs ${
                submitState === 'error'
                  ? 'border-rose-400/40 bg-rose-500/15 text-rose-100'
                  : 'border-emerald-400/40 bg-emerald-500/15 text-emerald-100'
              }`}
            >
              {submitNotice}
            </div>
          )}

          <div className="mt-4 flex flex-col gap-2.5">
            <button
              type="button"
              disabled={submitState === 'submitting'}
              onClick={handleSendBrief}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:opacity-60"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              {submitState === 'submitting' ? 'Sending Brief...' : 'Submit Brief for Technical Review'}
            </button>
            <a
              href={whatsappBriefUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { source: 'project_brief_generator' })}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-4 py-2.5 text-xs font-semibold text-emerald-200 transition hover:bg-emerald-500/25"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Share Summary on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
