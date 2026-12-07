import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarClock,
  ClipboardList,
  Download,
  ExternalLink,
  FileCheck2,
  Gauge,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { SITE_META } from '@/data/portfolioData';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { buildWhatsAppUrl, trackEvent } from '@/utils/analytics';
import { ConsultationForm } from '@/components/conversion/ConsultationForm';
import { ProjectBriefGenerator } from '@/components/conversion/ProjectBriefGenerator';
import { SoftwareComplexityEstimator } from '@/components/conversion/SoftwareComplexityEstimator';

type ToolTab = 'consultation' | 'brief' | 'estimator';

const SERVICE_COMPARISON = [
  {
    solution: 'Custom ERP & Business Management',
    bestFor: 'Growing SMEs & multi-branch teams replacing disconnected spreadsheets',
    coreModules: 'Finance, Inventory, Sales, Procurement, Approvals, Executive Reporting',
    ownership: 'Full source & data ownership',
  },
  {
    solution: 'Inventory, Sales & CRM Systems',
    bestFor: 'Retailers, wholesalers, distributors & B2B sales teams',
    coreModules: 'Live Stock Ledger, GRNs, Transfers, Invoicing, Sales Pipeline, Reminders',
    ownership: 'Tailored to pricing & branch rules',
  },
  {
    solution: 'HR, Leave & Payroll Automation',
    bestFor: 'Organisations automating staff records, leave requests & payroll prep',
    coreModules: 'Employee Directory, Leave Approvals, Attendance Inputs, Payslips, Audit Logs',
    ownership: 'Configurable rules & strict RBAC',
  },
  {
    solution: 'API & Fintech Integration',
    bestFor: 'Financial institutions & enterprises connecting payment or banking rails',
    coreModules: 'REST APIs, Payment Gateways, POS Settlement, Switch / Core Connectors',
    ownership: 'High-reliability & audit-ready',
  },
];

export function ConsultationPage() {
  const [activeTab, setActiveTab] = useState<ToolTab>('consultation');
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  useDocumentMeta({
    title: 'Request a Software Consultation & Project Planner | John Mfula',
    description:
      'Request a custom business software consultation, generate a structured project requirements brief, estimate technical complexity, or download our Business Software Planning Checklist.',
    canonicalPath: '/consultation/',
  });

  const handleRequestFormalQuote = (serviceName: string) => {
    setSelectedService(serviceName);
    setActiveTab('consultation');
    const el = document.getElementById('interactive-hub');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const whatsappDirect = buildWhatsAppUrl(
    SITE_META.phoneHref,
    'Hello John, I visited your Consultation Hub on johnmfula.com and would like to discuss a custom business software or automation project.'
  );

  return (
    <div className="bg-slate-50 text-slate-900">
      {/* Dark Navy Hero */}
      <header className="bg-[#0b1528] pt-28 pb-16 text-white sm:pt-36">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold tracking-wider text-sky-400 uppercase">
              Client Consultation &amp; Planning Hub
            </p>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Plan &amp; Scope Your Custom Business Software Project
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Whether you need a custom ERP, digital inventory control, HR &amp; payroll
              automation, CRM, or enterprise API integration, start by booking a
              consultation, generating a project brief, or estimating your technical scope.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={whatsappDirect}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { source: 'consultation_hero' })}
              className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp: {SITE_META.phoneDisplay}
            </a>
            <a
              href="/resources/business-software-planning-checklist.html"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('checklist_download', { source: 'consultation_hero' })}
              className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-sky-400 hover:text-white"
            >
              <FileCheck2 className="h-4 w-4 text-sky-400" aria-hidden="true" />
              Open Planning Checklist
            </a>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:px-6 lg:px-8">
        {/* Interactive 3-in-1 Conversion Hub */}
        <section id="interactive-hub" className="scroll-mt-24">
          <div
            role="tablist"
            aria-label="Project planning tools"
            className="mb-6 flex flex-wrap gap-2"
          >
            {(
              [
                { id: 'consultation', label: '1. Request a Consultation', icon: CalendarClock },
                { id: 'brief', label: '2. Project Brief Generator', icon: ClipboardList },
                { id: 'estimator', label: '3. Scope & Complexity Estimator', icon: Gauge },
              ] as const
            ).map(({ id, label, icon: Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(id)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                    active
                      ? 'border-slate-900 bg-slate-900 text-white shadow-sm'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-700'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {label}
                </button>
              );
            })}
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-9">
            {activeTab === 'consultation' && (
              <div>
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  Request a Software Consultation
                </h2>
                <p className="mt-1.5 mb-7 text-sm text-slate-600">
                  Share your organisation&apos;s operational goals and preferred contact
                  method. All enquiries go directly to John Mfula ({SITE_META.email}).
                </p>
                <ConsultationForm defaultService={selectedService} />
              </div>
            )}

            {activeTab === 'brief' && (
              <div>
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  Interactive Project Requirements Brief Generator
                </h2>
                <p className="mt-1.5 mb-7 text-sm text-slate-600">
                  Answer seven practical questions to produce a clean requirements brief
                  you can submit directly, share on WhatsApp, or keep for internal alignment.
                </p>
                <ProjectBriefGenerator />
              </div>
            )}

            {activeTab === 'estimator' && (
              <div>
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  Software Scope &amp; Complexity Estimator
                </h2>
                <p className="mt-1.5 mb-7 text-sm text-slate-600">
                  Explore indicative architectural complexity and rollout structure based on
                  your modules, users, and integration requirements before requesting a formal quotation.
                </p>
                <SoftwareComplexityEstimator
                  onRequestFormalQuote={handleRequestFormalQuote}
                />
              </div>
            )}
          </div>
        </section>

        {/* Downloadable Business Software Planning Checklist */}
        <section
          id="planning-checklist"
          aria-labelledby="checklist-heading"
          className="scroll-mt-24 rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-sky-50 p-7 sm:p-10"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs font-bold tracking-wider text-blue-700 uppercase">
                Free Downloadable Resource
              </p>
              <h2
                id="checklist-heading"
                className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl"
              >
                Business Software Planning Checklist – A Practical Guide for Organisations
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Prepare internally before speaking to any software vendor. This printable,
                eight-part operational checklist helps your leadership team map bottlenecks,
                existing spreadsheets, required modules, user roles, integrations, reporting
                needs, security expectations, and implementation priorities.
              </p>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-4">
              <a
                href="/resources/business-software-planning-checklist.html"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('checklist_download', { format: 'printable_html' })}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                Open Printable Checklist (PDF-Ready)
              </a>
              <a
                href="/resources/business-software-planning-checklist.html"
                download="Business-Software-Planning-Checklist-John-Mfula.html"
                onClick={() => trackEvent('checklist_download', { format: 'download' })}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-xs font-semibold text-slate-800 transition hover:border-blue-400 hover:text-blue-700"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Offline Copy
              </a>
            </div>
          </div>
        </section>

        {/* Service Comparison Guide */}
        <section aria-labelledby="service-compare-heading">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-bold tracking-wider text-blue-700 uppercase">
                Solution Comparison Guide
              </p>
              <h2
                id="service-compare-heading"
                className="mt-1 font-display text-2xl font-bold text-slate-900"
              >
                Matching Solutions to Operational Needs
              </h2>
            </div>
            <Link
              to="/services/business-software-automation/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline"
            >
              Explore Business Software &amp; Automation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-5 py-3.5 font-display text-xs font-semibold uppercase">Solution Area</th>
                  <th className="px-5 py-3.5 font-display text-xs font-semibold uppercase">Best Fit For</th>
                  <th className="px-5 py-3.5 font-display text-xs font-semibold uppercase">Typical Capabilities</th>
                  <th className="px-5 py-3.5 font-display text-xs font-semibold uppercase">Control Model</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                {SERVICE_COMPARISON.map((row) => (
                  <tr key={row.solution} className="hover:bg-slate-50">
                    <td className="px-5 py-4 font-display font-bold text-slate-900">{row.solution}</td>
                    <td className="px-5 py-4">{row.bestFor}</td>
                    <td className="px-5 py-4">{row.coreModules}</td>
                    <td className="px-5 py-4 font-medium text-blue-800">{row.ownership}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Engineering Delivery Process */}
        <section aria-labelledby="methodology-heading">
          <div className="mb-6">
            <p className="font-mono text-xs font-bold tracking-wider text-blue-700 uppercase">
              How We Work Together
            </p>
            <h2
              id="methodology-heading"
              className="mt-1 font-display text-2xl font-bold text-slate-900"
            >
              Structured, Transparent Delivery Methodology
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-4">
            {[
              ['01', 'Discovery & Requirements', 'Audit current spreadsheets, operational bottlenecks, roles, and integration constraints before quoting.'],
              ['02', 'Architecture & Prototype', 'Design relational schemas, security boundaries, and clickable UI flows for early alignment.'],
              ['03', 'Iterative Engineering', 'Build and test production modules in transparent milestones with hands-on stakeholder reviews.'],
              ['04', 'Rollout & Support', 'Deploy cleanly with backups, role-based staff onboarding, documentation, and ongoing support.'],
            ].map(([num, title, desc]) => (
              <div key={num} className="rounded-2xl border border-slate-200 bg-white p-6">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 font-mono text-xs font-bold text-blue-700">
                  {num}
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-slate-900">{title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-5 text-xs text-slate-600">
            <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
            <span>
              <strong>No fabricated promises:</strong> Every scope estimate, timeline, and
              compliance requirement is verified transparently during technical discovery.
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}
