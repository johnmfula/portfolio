import { useMemo, useState } from 'react';
import { ArrowRight, Gauge, Layers, MessageCircle, ShieldCheck } from 'lucide-react';
import { SITE_META } from '@/data/portfolioData';
import { buildWhatsAppUrl, trackEvent } from '@/utils/analytics';

interface SoftwareComplexityEstimatorProps {
  onRequestFormalQuote: (serviceName: string) => void;
}

export function SoftwareComplexityEstimator({
  onRequestFormalQuote,
}: SoftwareComplexityEstimatorProps) {
  const [softwareType, setSoftwareType] = useState('Custom ERP / Business Management System');
  const [moduleCount, setModuleCount] = useState(3);
  const [userTier, setUserTier] = useState<'small' | 'medium' | 'large'>('medium');
  const [integrations, setIntegrations] = useState(1);
  const [platform, setPlatform] = useState<'web' | 'mobile' | 'both'>('web');
  const [complexity, setComplexity] = useState<'standard' | 'moderate' | 'advanced'>('moderate');

  const assessment = useMemo(() => {
    let score = 0;
    score += moduleCount * 2;
    score += userTier === 'small' ? 2 : userTier === 'medium' ? 5 : 9;
    score += integrations * 3;
    score += platform === 'web' ? 2 : platform === 'mobile' ? 4 : 7;
    score += complexity === 'standard' ? 2 : complexity === 'moderate' ? 5 : 9;

    if (score <= 15) {
      return {
        tier: 'Foundation Scope',
        badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40',
        rollout: 'Single-phase core release with focused training and rapid adoption.',
        architecture:
          'Modular monolith web application backed by a normalised PostgreSQL or MySQL database, role-based access control, and automated daily backups.',
        nextStep:
          'Ideal for launching your highest-priority module quickly, validating team adoption, and expanding cleanly over time.',
      };
    }

    if (score <= 26) {
      return {
        tier: 'Growth Multi-Module Scope',
        badgeColor: 'bg-sky-500/20 text-sky-300 border-sky-400/40',
        rollout: 'Phased 2–3 milestone rollout starting with core operational workflows.',
        architecture:
          'Layered full-stack platform with dedicated REST API, asynchronous background jobs for alerts/reports, immutable audit trails, and external integration adapters.',
        nextStep:
          'Best approached with a structured discovery workshop to prioritise Phase 1 deliverables and validate integration specifications before development begins.',
      };
    }

    return {
      tier: 'Enterprise / High-Integration Scope',
      badgeColor: 'bg-indigo-500/20 text-indigo-300 border-indigo-400/40',
      rollout: 'Multi-phase enterprise delivery with staging UAT, data migration plan, and SLA support.',
      architecture:
        'Resilient enterprise architecture supporting high user concurrency, strict RBAC & approval governance, multi-branch or multi-tenant isolation, observability, and disaster recovery.',
      nextStep:
        'Requires formal architectural scoping, security/compliance review, and milestone-based technical specification prior to quotation.',
    };
  }, [complexity, integrations, moduleCount, platform, userTier]);

  const whatsappUrl = buildWhatsAppUrl(
    SITE_META.phoneHref,
    `Hello John, I used the Software Scope Estimator on johnmfula.com for a ${softwareType} (${moduleCount} modules, ${platform} platform, ${assessment.tier}) and would like to request a formal quotation.`
  );

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="space-y-5 lg:col-span-7">
        <div>
          <label htmlFor="est-type" className="block text-xs font-bold text-slate-700 uppercase">
            Type of Business Software
          </label>
          <select
            id="est-type"
            value={softwareType}
            onChange={(e) => setSoftwareType(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900"
          >
            <option>Custom ERP / Business Management System</option>
            <option>Inventory &amp; Sales Management System</option>
            <option>HR &amp; Payroll Automation System</option>
            <option>Customer Relationship Management (CRM)</option>
            <option>Workflow &amp; Approvals Platform</option>
            <option>Multi-Tenant SaaS Product</option>
          </select>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="est-modules" className="text-xs font-bold text-slate-700 uppercase">
                Number of Modules
              </label>
              <span className="font-mono text-xs font-bold text-blue-700">
                {moduleCount} {moduleCount === 1 ? 'module' : 'modules'}
              </span>
            </div>
            <input
              id="est-modules"
              type="range"
              min={1}
              max={8}
              value={moduleCount}
              onChange={(e) => setModuleCount(Number(e.target.value))}
              className="mt-2.5 w-full accent-blue-600"
            />
            <p className="mt-1 text-[11px] text-slate-500">
              e.g., Inventory, Sales, Finance, HR, Approvals, Reporting
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="est-int" className="text-xs font-bold text-slate-700 uppercase">
                External Integrations
              </label>
              <span className="font-mono text-xs font-bold text-blue-700">
                {integrations === 0 ? 'None' : `${integrations} system${integrations > 1 ? 's' : ''}`}
              </span>
            </div>
            <input
              id="est-int"
              type="range"
              min={0}
              max={5}
              value={integrations}
              onChange={(e) => setIntegrations(Number(e.target.value))}
              className="mt-2.5 w-full accent-blue-600"
            />
            <p className="mt-1 text-[11px] text-slate-500">
              e.g., Payments, banking APIs, WhatsApp, accounting exports
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          <div>
            <span className="block text-xs font-bold text-slate-700 uppercase">
              Expected Users
            </span>
            <div className="mt-2 flex flex-col gap-1.5">
              {(
                [
                  ['small', '1 – 15 users'],
                  ['medium', '16 – 100 users'],
                  ['large', '100+ / Multi-branch'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setUserTier(id)}
                  className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
                    userTier === id
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-blue-400'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-xs font-bold text-slate-700 uppercase">
              Target Platform
            </span>
            <div className="mt-2 flex flex-col gap-1.5">
              {(
                [
                  ['web', 'Web Application'],
                  ['mobile', 'Mobile App (iOS/Android)'],
                  ['both', 'Web + Mobile Suite'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setPlatform(id)}
                  className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
                    platform === id
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-blue-400'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-xs font-bold text-slate-700 uppercase">
              Workflow Complexity
            </span>
            <div className="mt-2 flex flex-col gap-1.5">
              {(
                [
                  ['standard', 'Standard CRUD & Reports'],
                  ['moderate', 'Approvals & Role Rules'],
                  ['advanced', 'Fintech / High-Compliance'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setComplexity(id)}
                  className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
                    complexity === id
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-blue-400'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Complexity Assessment Panel */}
      <div className="lg:col-span-5">
        <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-800 bg-[#0b1528] p-6 text-white shadow-lg">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-sky-400 uppercase">
                <Gauge className="h-4 w-4" aria-hidden="true" />
                Indicative Complexity
              </span>
              <span
                className={`rounded-full border px-3 py-1 font-mono text-[11px] font-bold ${assessment.badgeColor}`}
              >
                {assessment.tier}
              </span>
            </div>

            <div className="mt-5 space-y-4 text-sm">
              <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
                <p className="flex items-center gap-1.5 font-mono text-[11px] font-bold text-sky-300 uppercase">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  Recommended Architecture
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {assessment.architecture}
                </p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
                <p className="flex items-center gap-1.5 font-mono text-[11px] font-bold text-emerald-300 uppercase">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Recommended Rollout Approach
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {assessment.rollout}
                </p>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              <strong className="text-slate-200">Note:</strong> This estimator indicates
              technical scope and architecture complexity—not a fixed price or formal
              quotation. Accurate pricing depends on reviewed requirements, data migration,
              and third-party integration complexity.
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-2.5 border-t border-slate-800 pt-5">
            <button
              type="button"
              onClick={() => {
                trackEvent('complexity_estimate', {
                  tier: assessment.tier,
                  modules: moduleCount,
                  platform,
                });
                onRequestFormalQuote(softwareType);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              Request a Formal Quotation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { source: 'complexity_estimator' })}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-4 py-2.5 text-xs font-semibold text-emerald-200 transition hover:bg-emerald-500/25"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Discuss Estimate on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
