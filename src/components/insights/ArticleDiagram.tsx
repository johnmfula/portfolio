interface ArticleDiagramProps {
  id: string;
}

export function ArticleDiagram({ id }: ArticleDiagramProps) {
  switch (id) {
    case 'erp-integration-hub':
      return (
        <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-6">
          <svg
            viewBox="0 0 840 310"
            className="h-auto w-full"
            role="img"
            aria-label="Diagram comparing disconnected spreadsheets with an integrated ERP hub connecting Finance, Inventory, Sales, HR and Reporting"
          >
            {/* Left: Disconnected */}
            <rect x="12" y="16" width="336" height="278" rx="14" fill="#ffffff" stroke="#e2e8f0" />
            <text x="180" y="44" textAnchor="middle" fill="#b91c1c" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="700">
              DISCONNECTED SPREADSHEETS
            </text>
            <rect x="34" y="64" width="132" height="54" rx="10" fill="#fef2f2" stroke="#fecaca" />
            <text x="100" y="96" textAnchor="middle" fill="#7f1d1d" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="700">Sales Sheet</text>
            <rect x="194" y="64" width="132" height="54" rx="10" fill="#fef2f2" stroke="#fecaca" />
            <text x="260" y="96" textAnchor="middle" fill="#7f1d1d" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="700">Stock Sheet</text>
            <rect x="34" y="142" width="132" height="54" rx="10" fill="#fef2f2" stroke="#fecaca" />
            <text x="100" y="174" textAnchor="middle" fill="#7f1d1d" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="700">Finance File</text>
            <rect x="194" y="142" width="132" height="54" rx="10" fill="#fef2f2" stroke="#fecaca" />
            <text x="260" y="174" textAnchor="middle" fill="#7f1d1d" fontFamily="Inter, sans-serif" font-size="12" fontWeight="700">HR / Payroll</text>
            <text x="180" y="232" textAnchor="middle" fill="#64748b" fontFamily="Inter, sans-serif" fontSize="11.5">Manual re-entry • Version conflicts</text>
            <text x="180" y="252" textAnchor="middle" fill="#64748b" fontFamily="Inter, sans-serif" fontSize="11.5">Delayed month-end reconciliation</text>

            {/* Arrow */}
            <path d="M 364 155 L 414 155 M 404 146 L 414 155 L 404 164" fill="none" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

            {/* Right: Integrated ERP */}
            <rect x="430" y="16" width="398" height="278" rx="14" fill="#0f172a" />
            <text x="629" y="44" textAnchor="middle" fill="#38bdf8" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="700">
              INTEGRATED ERP PLATFORM
            </text>
            <line x1="520" y1="100" x2="585" y2="140" stroke="#38bdf8" strokeWidth="2" />
            <line x1="738" y1="100" x2="673" y2="140" stroke="#34d399" strokeWidth="2" />
            <line x1="520" y1="216" x2="585" y2="176" stroke="#60a5fa" strokeWidth="2" />
            <line x1="738" y1="216" x2="673" y2="176" stroke="#818cf8" strokeWidth="2" />

            <rect x="452" y="64" width="128" height="46" rx="10" fill="#1e293b" stroke="#38bdf8" strokeOpacity="0.45" />
            <text x="516" y="92" textAnchor="middle" fill="#f8fafc" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="700">Sales &amp; CRM</text>
            <rect x="678" y="64" width="128" height="46" rx="10" fill="#1e293b" stroke="#34d399" strokeOpacity="0.45" />
            <text x="742" y="92" textAnchor="middle" fill="#f8fafc" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="700">Inventory</text>
            <rect x="452" y="206" width="128" height="46" rx="10" fill="#1e293b" stroke="#60a5fa" strokeOpacity="0.45" />
            <text x="516" y="234" textAnchor="middle" fill="#f8fafc" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="700">Finance</text>
            <rect x="678" y="206" width="128" height="46" rx="10" fill="#1e293b" stroke="#818cf8" strokeOpacity="0.45" />
            <text x="742" y="234" textAnchor="middle" fill="#f8fafc" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="700">HR &amp; Payroll</text>

            <rect x="556" y="130" width="146" height="56" rx="12" fill="#2563eb" />
            <text x="629" y="154" textAnchor="middle" fill="#ffffff" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="800">Shared Core DB</text>
            <text x="629" y="172" textAnchor="middle" fill="#dbeafe" fontFamily="JetBrains Mono, monospace" fontSize="10">Live Reporting</text>
            <text x="629" y="276" textAnchor="middle" fill="#94a3b8" fontFamily="Inter, sans-serif" fontSize="11">Single source of truth across every department</text>
          </svg>
          <figcaption className="mt-3 text-center text-xs text-slate-600">
            Figure: Moving from disconnected department spreadsheets to a unified ERP database eliminates duplicate entry and enables real-time visibility.
          </figcaption>
        </figure>
      );

    case 'workflow-approval-stages':
      return (
        <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-6">
          <svg
            viewBox="0 0 860 170"
            className="h-auto w-full"
            role="img"
            aria-label="Approval workflow diagram: Request Submitted to Department Review to Approval to Notification to Completion"
          >
            {[
              ['01', 'Request Submitted', 'Form & Docs', '#2563eb'],
              ['02', 'Department Review', 'Policy Check', '#0284c7'],
              ['03', 'Approval Decision', 'Approve / Return', '#059669'],
              ['04', 'Notification', 'Alerts & Triggers', '#4f46e5'],
              ['05', 'Completion', 'Audit Archived', '#0f172a'],
            ].map(([step, label, sub, color], idx) => {
              const x = 14 + idx * 170;
              return (
                <g key={step}>
                  {idx < 4 && (
                    <path
                      d={`M ${x + 150} 82 L ${x + 168} 82 M ${x + 162} 76 L ${x + 168} 82 L ${x + 162} 88`}
                      fill="none"
                      stroke="#64748b"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  )}
                  <rect x={x} y="24" width="148" height="116" rx="14" fill="#ffffff" stroke="#cbd5e1" />
                  <rect x={x} y="24" width="148" height="8" rx="4" fill={color} />
                  <text x={x + 74} y="58" textAnchor="middle" fill={color} fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="700">
                    STAGE {step}
                  </text>
                  <text x={x + 74} y="86" textAnchor="middle" fill="#0f172a" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12.5" fontWeight="700">
                    {label}
                  </text>
                  <text x={x + 74} y="110" textAnchor="middle" fill="#64748b" fontFamily="Inter, sans-serif" fontSize="11">
                    {sub}
                  </text>
                </g>
              );
            })}
          </svg>
          <figcaption className="mt-3 text-center text-xs text-slate-600">
            Figure: Standard five-stage digital approval workflow with automated routing, escalations, and immutable audit tracking.
          </figcaption>
        </figure>
      );

    case 'crm-sales-pipeline':
      return (
        <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-6">
          <svg
            viewBox="0 0 880 165"
            className="h-auto w-full"
            role="img"
            aria-label="CRM sales pipeline stages: New Lead, Contacted, Qualified, Proposal, Negotiation, Won or Lost"
          >
            {[
              ['New Lead', 'Captured', '#2563eb'],
              ['Contacted', 'First Reply', '#0284c7'],
              ['Qualified', 'Needs Fit', '#0891b2'],
              ['Proposal', 'Quote Sent', '#4f46e5'],
              ['Negotiation', 'Terms Review', '#7c3aed'],
              ['Won / Lost', 'Closed Outcome', '#059669'],
            ].map(([stage, sub, color], idx) => {
              const x = 10 + idx * 145;
              return (
                <g key={stage}>
                  {idx < 5 && (
                    <path
                      d={`M ${x + 130} 82 L ${x + 143} 82 M ${x + 138} 77 L ${x + 143} 82 L ${x + 138} 87`}
                      fill="none"
                      stroke="#64748b"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  )}
                  <rect x={x} y="26" width="128" height="110" rx="12" fill="#ffffff" stroke={color} strokeOpacity="0.4" />
                  <rect x={x + 12} y="40" width="104" height="24" rx="12" fill={color} opacity="0.12" />
                  <text x={x + 64} y="56" textAnchor="middle" fill={color} fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">
                    STEP {idx + 1}
                  </text>
                  <text x={x + 64} y="90" textAnchor="middle" fill="#0f172a" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="700">
                    {stage}
                  </text>
                  <text x={x + 64} y="114" textAnchor="middle" fill="#64748b" fontFamily="Inter, sans-serif" fontSize="11">
                    {sub}
                  </text>
                </g>
              );
            })}
          </svg>
          <figcaption className="mt-3 text-center text-xs text-slate-600">
            Figure: Structured CRM sales pipeline from initial enquiry through qualification, proposal, negotiation, and recorded outcome.
          </figcaption>
        </figure>
      );

    case 'analytics-dashboard-concept':
      return (
        <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-6">
          <svg
            viewBox="0 0 840 280"
            className="h-auto w-full"
            role="img"
            aria-label="Conceptual management analytics dashboard showing Sales, Operating Expenses, Stock Levels, and Outstanding Invoices panels"
          >
            <rect x="8" y="8" width="824" height="264" rx="16" fill="#0f172a" />
            <text x="32" y="40" fill="#ffffff" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="15" fontWeight="700">
              Management Dashboard — Conceptual Layout (Illustrative Only)
            </text>
            <text x="808" y="40" textAnchor="end" fill="#38bdf8" fontFamily="JetBrains Mono, monospace" fontSize="11">
              ROLE: EXECUTIVE VIEW
            </text>
            <line x1="32" y1="54" x2="808" y2="54" stroke="rgba(148,163,184,0.22)" />

            {[
              ['SALES PERFORMANCE', 'Daily / Monthly Revenue', 'Filtered by branch, product & channel', '#2563eb'],
              ['OPERATING EXPENSES', 'Approved Spend Summary', 'Grouped by department & budget cap', '#059669'],
              ['INVENTORY HEALTH', 'Low-Stock & Reorder Watch', 'Items below threshold & slow movers', '#0284c7'],
              ['OUTSTANDING INVOICES', 'Receivables Ageing Buckets', 'Current, 30-day, 60-day & overdue', '#f59e0b'],
            ].map(([label, heading, sub, accent], idx) => {
              const col = idx % 2;
              const row = Math.floor(idx / 2);
              const x = 32 + col * 396;
              const y = 72 + row * 94;
              return (
                <g key={label}>
                  <rect x={x} y={y} width="380" height="80" rx="12" fill="#1e293b" stroke="rgba(148,163,184,0.2)" />
                  <rect x={x} y={y} width="6" height="80" rx="3" fill={accent} />
                  <text x={x + 20} y={y + 24} fill={accent} fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="700">
                    {label}
                  </text>
                  <text x={x + 20} y={y + 47} fill="#ffffff" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="14" fontWeight="700">
                    {heading}
                  </text>
                  <text x={x + 20} y={y + 66} fill="#94a3b8" fontFamily="Inter, sans-serif" fontSize="11.5">
                    {sub}
                  </text>
                </g>
              );
            })}
          </svg>
          <figcaption className="mt-3 text-center text-xs text-slate-600">
            Figure: Conceptual executive dashboard layout consolidating live sales, approved expenses, stock alerts, and invoice ageing without manual spreadsheet assembly.
          </figcaption>
        </figure>
      );

    case 'layered-system-architecture':
      return (
        <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-6">
          <svg
            viewBox="0 0 860 180"
            className="h-auto w-full"
            role="img"
            aria-label="Layered enterprise architecture: Users to Web and Mobile Interface to API Layer to Business Logic to Relational Database"
          >
            {[
              ['Users', 'Staff, Admins & Clients', '#0f172a'],
              ['Web / Mobile UI', 'React / Flutter Clients', '#0284c7'],
              ['API Layer', 'Auth, RBAC & Validation', '#2563eb'],
              ['Business Logic', 'ERP, Workflow & Rules', '#4f46e5'],
              ['Database', 'ACID Storage & Backups', '#059669'],
            ].map(([name, desc, color], idx) => {
              const x = 14 + idx * 170;
              return (
                <g key={name}>
                  {idx < 4 && (
                    <path
                      d={`M ${x + 150} 90 L ${x + 168} 90 M ${x + 162} 84 L ${x + 168} 90 L ${x + 162} 96`}
                      fill="none"
                      stroke="#475569"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  )}
                  <rect x={x} y="32" width="148" height="116" rx="14" fill="#ffffff" stroke={color} strokeWidth="1.5" />
                  <rect x={x + 14} y="46" width="120" height="24" rx="8" fill={color} />
                  <text x={x + 74} y="62" textAnchor="middle" fill="#ffffff" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="700">
                    LAYER {idx + 1}
                  </text>
                  <text x={x + 74} y="98" textAnchor="middle" fill="#0f172a" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13.5" fontWeight="800">
                    {name}
                  </text>
                  <text x={x + 74} y="122" textAnchor="middle" fill="#64748b" fontFamily="Inter, sans-serif" fontSize="11">
                    {desc}
                  </text>
                </g>
              );
            })}
          </svg>
          <figcaption className="mt-3 text-center text-xs text-slate-600">
            Figure: Separation of concerns across presentation, API gateway, domain business logic, and transactional relational storage.
          </figcaption>
        </figure>
      );

    case 'multi-tenant-saas-isolation':
      return (
        <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-6">
          <svg
            viewBox="0 0 840 290"
            className="h-auto w-full"
            role="img"
            aria-label="Multi-tenant SaaS architecture showing multiple organisations connected to a shared application tier with isolated data boundaries"
          >
            {/* Orgs */}
            {[
              ['Organisation A', 'tenant_a.app.com', '#2563eb', 40],
              ['Organisation B', 'tenant_b.app.com', '#059669', 300],
              ['Organisation C', 'tenant_c.app.com', '#4f46e5', 560],
            ].map(([name, host, col, x]) => (
              <g key={String(name)}>
                <rect x={Number(x)} y="14" width="240" height="58" rx="12" fill="#ffffff" stroke={String(col)} strokeWidth="1.5" />
                <text x={Number(x) + 120} y="38" textAnchor="middle" fill="#0f172a" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13.5" fontWeight="700">
                  {name}
                </text>
                <text x={Number(x) + 120} y="57" textAnchor="middle" fill="#64748b" fontFamily="JetBrains Mono, monospace" fontSize="10.5">
                  {host}
                </text>
                <line x1={Number(x) + 120} y1="72" x2={Number(x) + 120} y2="104" stroke={String(col)} strokeWidth="2" />
              </g>
            ))}

            {/* Shared App */}
            <rect x="40" y="104" width="760" height="68" rx="14" fill="#0f172a" />
            <text x="420" y="132" textAnchor="middle" fill="#38bdf8" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="700">
              SHARED APPLICATION TIER &amp; TENANT CONTEXT MIDDLEWARE
            </text>
            <text x="420" y="155" textAnchor="middle" fill="#e2e8f0" fontFamily="Inter, sans-serif" fontSize="12.5">
              Resolves tenant identity per request, enforces RBAC &amp; injects strict tenant isolation boundary
            </text>

            {/* Isolated Data Partitions */}
            {[
              ['Isolated Partition A', 'Tenant A Data Only', '#2563eb', 40],
              ['Isolated Partition B', 'Tenant B Data Only', '#059669', 300],
              ['Isolated Partition C', 'Tenant C Data Only', '#4f46e5', 560],
            ].map(([name, sub, col, x]) => (
              <g key={String(name)}>
                <line x1={Number(x) + 120} y1="172" x2={Number(x) + 120} y2="204" stroke="#64748b" strokeWidth="2" strokeDasharray="4 3" />
                <rect x={Number(x)} y="204" width="240" height="68" rx="12" fill="#ffffff" stroke={String(col)} strokeDasharray="5 3" strokeWidth="1.5" />
                <text x={Number(x) + 120} y="233" textAnchor="middle" fill={String(col)} fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="800">
                  {name}
                </text>
                <text x={Number(x) + 120} y="254" textAnchor="middle" fill="#64748b" fontFamily="Inter, sans-serif" fontSize="11.5">
                  {sub} (RLS / Schema / DB)
                </text>
              </g>
            ))}
          </svg>
          <figcaption className="mt-3 text-center text-xs text-slate-600">
            Figure: Multiple organisations share one deployed SaaS codebase while tenant context middleware and database boundaries keep every tenant&apos;s data strictly isolated.
          </figcaption>
        </figure>
      );

    default:
      return null;
  }
}
