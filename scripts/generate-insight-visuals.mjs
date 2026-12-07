import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.resolve('public/images/insights');
fs.mkdirSync(OUT_DIR, { recursive: true });

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function wrapLines(text, maxChars) {
  const words = text.split(' ');
  const lines = [];
  let current = '';
  for (const w of words) {
    if ((current + ' ' + w).trim().length > maxChars && current) {
      lines.push(current);
      current = w;
    } else {
      current = (current + ' ' + w).trim();
    }
  }
  if (current) lines.push(current);
  return lines;
}

function renderCardFrame({ filename, category, title, subtitle, accent, accentSoft, illustrationSvg }) {
  const titleLines = wrapLines(title, 26).slice(0, 3);
  const titleMarkup = titleLines
    .map(
      (line, idx) =>
        `<text x="68" y="${238 + idx * 54}" fill="#ffffff" font-family="Plus Jakarta Sans, Inter, system-ui, -apple-system, Segoe UI, sans-serif" font-size="42" font-weight="800" letter-spacing="-0.8">${esc(line)}</text>`
    )
    .join('\n    ');

  const subtitleY = 238 + titleLines.length * 54 + 14;
  const subLines = wrapLines(subtitle, 44).slice(0, 2);
  const subtitleMarkup = subLines
    .map(
      (line, idx) =>
        `<text x="68" y="${subtitleY + idx * 28}" fill="#cbd5e1" font-family="Inter, system-ui, -apple-system, Segoe UI, sans-serif" font-size="18" font-weight="400">${esc(line)}</text>`
    )
    .join('\n    ');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630" role="img" aria-label="${esc(title)}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1200" y2="630" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#0b1528"/>
      <stop offset="55%" stop-color="#0f1f3a"/>
      <stop offset="100%" stop-color="#0c172b"/>
    </linearGradient>
    <radialGradient id="glow" cx="76%" cy="38%" r="48%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="36" height="36" patternUnits="userSpaceOnUse">
      <path d="M 36 0 L 0 0 0 36" fill="none" stroke="rgba(148,163,184,0.08)" stroke-width="1"/>
    </pattern>
    <filter id="cardShadow" x="-10%" y="-10%" width="120%" height="125%">
      <feDropShadow dx="0" dy="16" stdDeviation="18" flood-color="#020617" flood-opacity="0.45"/>
    </filter>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>

  <!-- Top accent bar -->
  <rect x="0" y="0" width="1200" height="5" fill="${accent}"/>

  <!-- Left Editorial Metadata -->
  <g>
    <!-- Publication badge -->
    <rect x="68" y="64" width="34" height="34" rx="9" fill="${accent}"/>
    <text x="85" y="87" text-anchor="middle" fill="#ffffff" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="14" font-weight="800">JM</text>
    <text x="114" y="80" fill="#f8fafc" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="15" font-weight="700">Engineering Insights</text>
    <text x="114" y="97" fill="#94a3b8" font-family="JetBrains Mono, ui-monospace, monospace" font-size="11">johnmfula.com</text>

    <!-- Category pill -->
    <rect x="68" y="138" width="${Math.max(170, category.length * 9.5 + 38)}" height="34" rx="17" fill="${accentSoft}" stroke="${accent}" stroke-opacity="0.5"/>
    <circle cx="88" cy="155" r="4" fill="${accent}"/>
    <text x="102" y="160" fill="#e2e8f0" font-family="JetBrains Mono, ui-monospace, monospace" font-size="12" font-weight="600" letter-spacing="0.6">${esc(category.toUpperCase())}</text>

    <!-- Headline & subtitle -->
    ${titleMarkup}
    ${subtitleMarkup}

    <!-- Author footer strip -->
    <line x1="68" y1="534" x2="540" y2="534" stroke="rgba(148,163,184,0.2)" stroke-width="1"/>
    <text x="68" y="566" fill="#f8fafc" font-family="Inter, system-ui, sans-serif" font-size="15" font-weight="600">By John Mfula</text>
    <text x="184" y="566" fill="#64748b" font-family="Inter, system-ui, sans-serif" font-size="15">•</text>
    <text x="200" y="566" fill="#94a3b8" font-family="Inter, system-ui, sans-serif" font-size="14">Software Engineer &amp; Technology Consultant</text>
  </g>

  <!-- Right Conceptual Enterprise Illustration -->
  <g transform="translate(615, 68)" filter="url(#cardShadow)">
    ${illustrationSvg}
  </g>
</svg>`;

  fs.writeFileSync(path.join(OUT_DIR, filename), svg, 'utf8');
}

const visuals = [
  {
    filename: 'erp-software-integrated-business-dashboard.svg',
    category: 'Business Systems & ERP',
    title: 'What Is ERP Software & How It Transforms Operations',
    subtitle: 'Connecting finance, inventory, sales, HR and reporting in one system.',
    accent: '#2563eb',
    accentSoft: 'rgba(37,99,235,0.18)',
    illustrationSvg: `
      <rect width="520" height="494" rx="20" fill="#ffffff"/>
      <rect width="520" height="44" rx="20" fill="#f1f5f9"/>
      <rect y="24" width="520" height="20" fill="#f1f5f9"/>
      <circle cx="24" cy="22" r="5" fill="#94a3b8"/>
      <circle cx="42" cy="22" r="5" fill="#cbd5e1"/>
      <circle cx="60" cy="22" r="5" fill="#cbd5e1"/>
      <text x="86" y="27" fill="#334155" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600">ERP Unified Core Platform</text>

      <!-- Central Hub -->
      <rect x="175" y="198" width="170" height="92" rx="16" fill="#0f172a"/>
      <text x="260" y="238" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">SINGLE DATABASE</text>
      <text x="260" y="262" text-anchor="middle" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="17" font-weight="800">ERP Core Engine</text>

      <!-- Connectors -->
      <line x1="140" y1="138" x2="215" y2="198" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="5 4"/>
      <line x1="380" y1="138" x2="305" y2="198" stroke="#059669" stroke-width="2.5" stroke-dasharray="5 4"/>
      <line x1="140" y1="358" x2="215" y2="290" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="5 4"/>
      <line x1="380" y1="358" x2="305" y2="290" stroke="#4f46e5" stroke-width="2.5" stroke-dasharray="5 4"/>

      <!-- 4 Module Cards -->
      <rect x="30" y="76" width="195" height="80" rx="14" fill="#eff6ff" stroke="#bfdbfe"/>
      <text x="48" y="106" fill="#1e3a8a" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="700">Finance &amp; Ledger</text>
      <text x="48" y="128" fill="#475569" font-family="Inter, sans-serif" font-size="12">Invoicing • Reconciliation</text>
      <rect x="48" y="139" width="110" height="6" rx="3" fill="#2563eb" opacity="0.7"/>

      <rect x="295" y="76" width="195" height="80" rx="14" fill="#ecfdf5" stroke="#a7f3d0"/>
      <text x="313" y="106" fill="#065f46" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="700">Inventory &amp; Stock</text>
      <text x="313" y="128" fill="#475569" font-family="Inter, sans-serif" font-size="12">Warehouses • Reorders</text>
      <rect x="313" y="139" width="130" height="6" rx="3" fill="#059669" opacity="0.75"/>

      <rect x="30" y="340" width="195" height="80" rx="14" fill="#f0f9ff" stroke="#bae6fd"/>
      <text x="48" y="370" fill="#0c4a6e" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="700">Sales &amp; CRM</text>
      <text x="48" y="392" fill="#475569" font-family="Inter, sans-serif" font-size="12">Orders • Customer History</text>
      <rect x="48" y="403" width="120" height="6" rx="3" fill="#0284c7" opacity="0.75"/>

      <rect x="295" y="340" width="195" height="80" rx="14" fill="#eef2ff" stroke="#c7d2fe"/>
      <text x="313" y="370" fill="#312e81" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="700">HR &amp; Payroll</text>
      <text x="313" y="392" fill="#475569" font-family="Inter, sans-serif" font-size="12">Leave • Payslips • Roles</text>
      <rect x="313" y="403" width="102" height="6" rx="3" fill="#4f46e5" opacity="0.75"/>

      <!-- Bottom Reporting Bar -->
      <rect x="30" y="438" width="460" height="36" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>
      <text x="260" y="461" text-anchor="middle" fill="#0f172a" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600">Real-Time Executive Reporting &amp; Audit Trails</text>
    `,
  },
  {
    filename: 'custom-erp-vs-ready-made-erp-comparison.svg',
    category: 'Business Systems & ERP',
    title: 'Custom ERP vs Ready-Made ERP Comparison',
    subtitle: 'Weighing control, scalability, ownership, and cost before investing.',
    accent: '#2563eb',
    accentSoft: 'rgba(37,99,235,0.18)',
    illustrationSvg: `
      <rect width="520" height="494" rx="20" fill="#ffffff"/>
      <text x="28" y="42" fill="#0f172a" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="800">Architecture Decision Matrix</text>
      <line x1="28" y1="58" x2="492" y2="58" stroke="#e2e8f0"/>

      <!-- Left Card: Custom ERP -->
      <rect x="28" y="78" width="222" height="384" rx="16" fill="#0f172a"/>
      <rect x="44" y="96" width="108" height="24" rx="12" fill="rgba(37,99,235,0.28)"/>
      <text x="98" y="112" text-anchor="middle" fill="#60a5fa" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">CUSTOM ERP</text>
      <text x="44" y="148" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="17" font-weight="700">Tailored Architecture</text>

      <rect x="44" y="172" width="190" height="44" rx="10" fill="rgba(255,255,255,0.06)"/>
      <text x="58" y="199" fill="#e2e8f0" font-family="Inter, sans-serif" font-size="13">✓ Built for exact workflows</text>

      <rect x="44" y="228" width="190" height="44" rx="10" fill="rgba(255,255,255,0.06)"/>
      <text x="58" y="255" fill="#e2e8f0" font-family="Inter, sans-serif" font-size="13">✓ Full IP &amp; data ownership</text>

      <rect x="44" y="284" width="190" height="44" rx="10" fill="rgba(255,255,255,0.06)"/>
      <text x="58" y="311" fill="#e2e8f0" font-family="Inter, sans-serif" font-size="13">✓ Zero per-seat license lock</text>

      <rect x="44" y="340" width="190" height="44" rx="10" fill="rgba(255,255,255,0.06)"/>
      <text x="58" y="367" fill="#e2e8f0" font-family="Inter, sans-serif" font-size="13">✓ Deep API &amp; payment hooks</text>

      <rect x="44" y="402" width="190" height="38" rx="10" fill="#2563eb"/>
      <text x="139" y="426" text-anchor="middle" fill="#ffffff" font-family="Inter, sans-serif" font-size="12" font-weight="700">Higher Upfront • Full Fit</text>

      <!-- Right Card: Off-the-Shelf -->
      <rect x="270" y="78" width="222" height="384" rx="16" fill="#f8fafc" stroke="#cbd5e1"/>
      <rect x="286" y="96" width="124" height="24" rx="12" fill="#e2e8f0"/>
      <text x="348" y="112" text-anchor="middle" fill="#334155" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">READY-MADE</text>
      <text x="286" y="148" fill="#0f172a" font-family="Plus Jakarta Sans, sans-serif" font-size="17" font-weight="700">Packaged SaaS Suite</text>

      <rect x="286" y="172" width="190" height="44" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
      <text x="300" y="199" fill="#334155" font-family="Inter, sans-serif" font-size="13">• Fast initial deployment</text>

      <rect x="286" y="228" width="190" height="44" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
      <text x="300" y="255" fill="#334155" font-family="Inter, sans-serif" font-size="13">• Standardised modules</text>

      <rect x="286" y="284" width="190" height="44" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
      <text x="300" y="311" fill="#334155" font-family="Inter, sans-serif" font-size="13">• Recurring per-user fees</text>

      <rect x="286" y="340" width="190" height="44" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
      <text x="300" y="367" fill="#334155" font-family="Inter, sans-serif" font-size="13">• Limited custom logic</text>

      <rect x="286" y="402" width="190" height="38" rx="10" fill="#e2e8f0"/>
      <text x="381" y="426" text-anchor="middle" fill="#1e293b" font-family="Inter, sans-serif" font-size="12" font-weight="700">Quick Start • Fixed Rules</text>
    `,
  },
  {
    filename: 'signs-business-needs-management-system.svg',
    category: 'Business Systems & ERP',
    title: '7 Signs Your Business Needs a Management System',
    subtitle: 'Moving past spreadsheet friction, stock discrepancies, and slow reports.',
    accent: '#2563eb',
    accentSoft: 'rgba(37,99,235,0.18)',
    illustrationSvg: `
      <rect width="520" height="494" rx="20" fill="#ffffff"/>
      <rect width="520" height="54" rx="20" fill="#0f172a"/>
      <rect y="34" width="520" height="20" fill="#0f172a"/>
      <text x="28" y="34" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="700">Operational Readiness Assessment</text>
      <text x="490" y="34" text-anchor="end" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="12">7 SIGNALS</text>

      ${[
        ['01', 'Spreadsheet Dependency', 'Version conflicts across teams', '#ef4444'],
        ['02', 'Duplicate Records', 'Inconsistent client & stock data', '#f97316'],
        ['03', 'Inventory Blind Spots', 'Stockouts & unrecorded shrinkage', '#eab308'],
        ['04', 'Delayed Financial Reports', 'Days spent closing monthly figures', '#2563eb'],
        ['05', 'Fragmented Customer Logs', 'Missed quotes & follow-ups', '#0284c7'],
        ['06', 'Manual Paper Approvals', 'Slow purchasing & leave sign-off', '#4f46e5'],
        ['07', 'No Centralised Visibility', 'Decisions made without live KPIs', '#059669'],
      ]
        .map(
          ([num, label, desc, col], i) => `
      <g transform="translate(26, ${72 + i * 57})">
        <rect width="468" height="46" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>
        <rect x="10" y="9" width="32" height="28" rx="7" fill="${col}" opacity="0.14"/>
        <text x="26" y="28" text-anchor="middle" fill="${col}" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">${num}</text>
        <text x="54" y="22" fill="#0f172a" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700">${esc(label)}</text>
        <text x="54" y="38" fill="#64748b" font-family="Inter, sans-serif" font-size="11">${esc(desc)}</text>
        <circle cx="446" cy="23" r="6" fill="${col}" opacity="0.8"/>
      </g>`
        )
        .join('')}
    `,
  },
  {
    filename: 'business-processes-to-automate-workflow.svg',
    category: 'Business Automation',
    title: '10 Business Processes Every Growing Team Should Automate',
    subtitle: 'Connecting enquiries, invoicing, approvals, stock alerts, and reporting.',
    accent: '#059669',
    accentSoft: 'rgba(5,150,105,0.2)',
    illustrationSvg: `
      <rect width="520" height="494" rx="20" fill="#ffffff"/>
      <text x="28" y="40" fill="#0f172a" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="800">High-Impact Automation Pipeline</text>
      <text x="28" y="59" fill="#64748b" font-family="Inter, sans-serif" font-size="12">Event-driven triggers replacing repetitive manual tasks</text>

      <!-- Automated Flow Nodes -->
      <rect x="28" y="84" width="214" height="72" rx="14" fill="#ecfdf5" stroke="#a7f3d0"/>
      <text x="44" y="112" fill="#065f46" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="700">Customer &amp; Sales</text>
      <text x="44" y="134" fill="#334155" font-family="Inter, sans-serif" font-size="11.5">Enquiries • Orders • Follow-ups</text>

      <rect x="278" y="84" width="214" height="72" rx="14" fill="#eff6ff" stroke="#bfdbfe"/>
      <text x="294" y="112" fill="#1e3a8a" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="700">Finance &amp; Billing</text>
      <text x="294" y="134" fill="#334155" font-family="Inter, sans-serif" font-size="11.5">Invoices • Expenses • Reports</text>

      <rect x="28" y="336" width="214" height="72" rx="14" fill="#f0f9ff" stroke="#bae6fd"/>
      <text x="44" y="364" fill="#0c4a6e" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="700">Inventory &amp; Purchasing</text>
      <text x="44" y="386" fill="#334155" font-family="Inter, sans-serif" font-size="11.5">Reorder Alerts • PO Approvals</text>

      <rect x="278" y="336" width="214" height="72" rx="14" fill="#eef2ff" stroke="#c7d2fe"/>
      <text x="294" y="364" fill="#312e81" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="700">HR &amp; People Ops</text>
      <text x="294" y="386" fill="#334155" font-family="Inter, sans-serif" font-size="11.5">Leave Requests • Payroll Prep</text>

      <!-- Center Engine -->
      <line x1="135" y1="156" x2="210" y2="212" stroke="#059669" stroke-width="2.5"/>
      <line x1="385" y1="156" x2="310" y2="212" stroke="#2563eb" stroke-width="2.5"/>
      <line x1="135" y1="336" x2="210" y2="282" stroke="#0284c7" stroke-width="2.5"/>
      <line x1="385" y1="336" x2="310" y2="282" stroke="#4f46e5" stroke-width="2.5"/>

      <rect x="148" y="206" width="224" height="82" rx="16" fill="#0f172a"/>
      <text x="260" y="238" text-anchor="middle" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">WORKFLOW &amp; RULES ENGINE</text>
      <text x="260" y="264" text-anchor="middle" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="800">10 Automated Core Flows</text>

      <rect x="28" y="430" width="464" height="40" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>
      <text x="260" y="455" text-anchor="middle" fill="#0f172a" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="600">Notifications  •  Approvals  •  Audit Logs  •  Scheduled Reports</text>
    `,
  },
  {
    filename: 'hr-payroll-automation-dashboard.svg',
    category: 'Business Automation',
    title: 'Automating HR & Payroll Operations Securely',
    subtitle: 'Centralised records, leave approvals, payroll cycles, and audit logs.',
    accent: '#059669',
    accentSoft: 'rgba(5,150,105,0.2)',
    illustrationSvg: `
      <rect width="520" height="494" rx="20" fill="#ffffff"/>
      <rect width="520" height="54" rx="20" fill="#0f172a"/>
      <rect y="34" width="520" height="20" fill="#0f172a"/>
      <text x="28" y="33" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="700">HR &amp; Payroll Operations Suite</text>
      <rect x="378" y="15" width="116" height="24" rx="12" fill="rgba(52,211,153,0.2)"/>
      <text x="436" y="31" text-anchor="middle" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700">RBAC SECURED</text>

      <!-- Top Summary Tiles -->
      <rect x="28" y="76" width="144" height="84" rx="12" fill="#f8fafc" stroke="#e2e8f0"/>
      <text x="42" y="100" fill="#64748b" font-family="JetBrains Mono, monospace" font-size="10">DIRECTORY</text>
      <text x="42" y="128" fill="#0f172a" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="800">Staff Profiles</text>
      <text x="42" y="146" fill="#059669" font-family="Inter, sans-serif" font-size="11">Contracts &amp; Roles</text>

      <rect x="188" y="76" width="144" height="84" rx="12" fill="#f8fafc" stroke="#e2e8f0"/>
      <text x="202" y="100" fill="#64748b" font-family="JetBrains Mono, monospace" font-size="10">WORKFLOW</text>
      <text x="202" y="128" fill="#0f172a" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="800">Leave Portal</text>
      <text x="202" y="146" fill="#2563eb" font-family="Inter, sans-serif" font-size="11">Balances &amp; Approvals</text>

      <rect x="348" y="76" width="144" height="84" rx="12" fill="#f8fafc" stroke="#e2e8f0"/>
      <text x="362" y="100" fill="#64748b" font-family="JetBrains Mono, monospace" font-size="10">PAYROLL RUN</text>
      <text x="362" y="128" fill="#0f172a" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="800">Payslip Batch</text>
      <text x="362" y="146" fill="#4f46e5" font-family="Inter, sans-serif" font-size="11">Verified Rules Engine</text>

      <!-- Payroll Cycle Card -->
      <rect x="28" y="180" width="464" height="176" rx="14" fill="#f8fafc" stroke="#e2e8f0"/>
      <text x="46" y="208" fill="#0f172a" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="700">Monthly Payroll Preparation Stages</text>

      <rect x="46" y="226" width="96" height="58" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
      <text x="94" y="250" text-anchor="middle" fill="#0f172a" font-family="Inter, sans-serif" font-size="12" font-weight="700">1. Inputs</text>
      <text x="94" y="268" text-anchor="middle" fill="#64748b" font-family="Inter, sans-serif" font-size="10.5">Attendance</text>

      <rect x="158" y="226" width="96" height="58" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
      <text x="206" y="250" text-anchor="middle" fill="#0f172a" font-family="Inter, sans-serif" font-size="12" font-weight="700">2. Compute</text>
      <text x="206" y="268" text-anchor="middle" fill="#64748b" font-family="Inter, sans-serif" font-size="10.5">Deductions</text>

      <rect x="270" y="226" width="96" height="58" rx="10" fill="#ecfdf5" stroke="#6ee7b7"/>
      <text x="318" y="250" text-anchor="middle" fill="#065f46" font-family="Inter, sans-serif" font-size="12" font-weight="700">3. Approve</text>
      <text x="318" y="268" text-anchor="middle" fill="#047857" font-family="Inter, sans-serif" font-size="10.5">Finance Sign</text>

      <rect x="382" y="226" width="92" height="58" rx="10" fill="#0f172a"/>
      <text x="428" y="250" text-anchor="middle" fill="#ffffff" font-family="Inter, sans-serif" font-size="12" font-weight="700">4. Issue</text>
      <text x="428" y="268" text-anchor="middle" fill="#34d399" font-family="Inter, sans-serif" font-size="10.5">PDF Slips</text>

      <rect x="46" y="302" width="428" height="36" rx="8" fill="#ffffff" stroke="#e2e8f0"/>
      <text x="62" y="324" fill="#334155" font-family="JetBrains Mono, monospace" font-size="11">Audit Trail: Every salary adjustment &amp; approval timestamped by user ID</text>

      <!-- Bottom Compliance Note -->
      <rect x="28" y="376" width="464" height="90" rx="14" fill="#0f172a"/>
      <text x="48" y="406" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">GOVERNANCE &amp; SECURITY</text>
      <text x="48" y="430" fill="#f8fafc" font-family="Inter, sans-serif" font-size="13">Role-Based Access • Encrypted Records • Configurable Statutory Rules</text>
      <text x="48" y="450" fill="#94a3b8" font-family="Inter, sans-serif" font-size="11.5">Validate statutory tax &amp; labour rules with qualified local advisors.</text>
    `,
  },
  {
    filename: 'workflow-automation-approval-stages.svg',
    category: 'Business Automation',
    title: 'How Workflow Automation Boosts Team Productivity',
    subtitle: 'Structured approvals, escalations, notifications, and accountability.',
    accent: '#059669',
    accentSoft: 'rgba(5,150,105,0.2)',
    illustrationSvg: `
      <rect width="520" height="494" rx="20" fill="#ffffff"/>
      <text x="28" y="42" fill="#0f172a" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="800">Approval Workflow State Machine</text>
      <line x1="28" y1="58" x2="492" y2="58" stroke="#e2e8f0"/>

      ${[
        ['1', 'Request Submitted', 'Staff submits digital form with supporting attachments', '#2563eb', '#eff6ff'],
        ['2', 'Department Review', 'Automatic routing to line manager based on cost centre', '#0284c7', '#f0f9ff'],
        ['3', 'Policy Approval & Escalation', 'Threshold checks, SLA reminders, approve or return', '#059669', '#ecfdf5'],
        ['4', 'Automated Notification', 'Instant email / portal alerts to requester & finance', '#4f46e5', '#eef2ff'],
        ['5', 'Completion & Immutable Audit', 'Records archived with actor, decision, and timestamp', '#0f172a', '#f1f5f9'],
      ]
        .map(
          ([num, heading, desc, col, bg], i) => `
      <g transform="translate(30, ${78 + i * 78})">
        ${i < 4 ? `<line x1="24" y1="56" x2="24" y2="78" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 3"/>` : ''}
        <rect width="460" height="58" rx="14" fill="${bg}" stroke="${col}" stroke-opacity="0.28"/>
        <circle cx="28" cy="29" r="15" fill="${col}"/>
        <text x="28" y="34" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700">${num}</text>
        <text x="58" y="26" fill="#0f172a" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="700">${esc(heading)}</text>
        <text x="58" y="44" fill="#475569" font-family="Inter, sans-serif" font-size="11.5">${esc(desc)}</text>
      </g>`
        )
        .join('')}
    `,
  },
  {
    filename: 'digital-inventory-management-dashboard.svg',
    category: 'Inventory, Sales & CRM',
    title: 'Why Growing Businesses Need Digital Inventory Control',
    subtitle: 'Real-time stock tracking, reorder thresholds, and purchase workflows.',
    accent: '#0284c7',
    accentSoft: 'rgba(2,132,199,0.2)',
    illustrationSvg: `
      <rect width="520" height="494" rx="20" fill="#ffffff"/>
      <rect width="520" height="54" rx="20" fill="#0f172a"/>
      <rect y="34" width="520" height="20" fill="#0f172a"/>
      <text x="28" y="33" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="700">Stock &amp; Warehouse Control Ledger</text>
      <text x="490" y="33" text-anchor="end" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="11">LIVE LEDGER</text>

      <!-- Stock Movement Header -->
      <rect x="28" y="74" width="222" height="86" rx="14" fill="#f0f9ff" stroke="#bae6fd"/>
      <text x="44" y="100" fill="#0369a1" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">GOODS RECEIPTS (GRN)</text>
      <text x="44" y="126" fill="#0f172a" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="800">Supplier → Warehouse</text>
      <text x="44" y="145" fill="#475569" font-family="Inter, sans-serif" font-size="11.5">PO verification &amp; batch cost</text>

      <rect x="270" y="74" width="222" height="86" rx="14" fill="#ecfdf5" stroke="#a7f3d0"/>
      <text x="286" y="100" fill="#047857" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">SALES &amp; TRANSFERS</text>
      <text x="286" y="126" fill="#0f172a" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="800">Real-Time Deduction</text>
      <text x="286" y="145" fill="#475569" font-family="Inter, sans-serif" font-size="11.5">POS, branch transfers &amp; returns</text>

      <!-- Conceptual Stock Table -->
      <rect x="28" y="180" width="464" height="208" rx="14" fill="#f8fafc" stroke="#e2e8f0"/>
      <text x="44" y="206" fill="#64748b" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">SKU / ITEM</text>
      <text x="240" y="206" fill="#64748b" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">ON HAND</text>
      <text x="330" y="206" fill="#64748b" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">REORDER</text>
      <text x="418" y="206" fill="#64748b" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">STATUS</text>
      <line x1="28" y1="218" x2="492" y2="218" stroke="#e2e8f0"/>

      ${[
        ['SKU-104 • Inverter Unit', '42', '15', 'Healthy', '#059669', '#d1fae5'],
        ['SKU-209 • Solar Panel', '11', '20', 'Low Alert', '#d97706', '#fef3c7'],
        ['SKU-312 • Cable Roll 50m', '68', '25', 'Healthy', '#059669', '#d1fae5'],
        ['SKU-418 • Breaker Box', '4', '12', 'Reorder PO', '#dc2626', '#fee2e2'],
      ]
        .map(
          ([item, qty, min, status, fg, bg], i) => `
      <g transform="translate(0, ${226 + i * 39})">
        <text x="44" y="20" fill="#0f172a" font-family="Inter, sans-serif" font-size="12.5" font-weight="600">${esc(item)}</text>
        <text x="255" y="20" fill="#0f172a" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="700">${qty}</text>
        <text x="346" y="20" fill="#64748b" font-family="JetBrains Mono, monospace" font-size="12">${min}</text>
        <rect x="404" y="4" width="76" height="22" rx="11" fill="${bg}"/>
        <text x="442" y="19" text-anchor="middle" fill="${fg}" font-family="Inter, sans-serif" font-size="10.5" font-weight="700">${status}</text>
      </g>`
        )
        .join('')}

      <rect x="28" y="408" width="464" height="58" rx="14" fill="#0f172a"/>
      <text x="48" y="434" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">INTEGRATED VALUATION &amp; ACCOUNTING</text>
      <text x="48" y="454" fill="#e2e8f0" font-family="Inter, sans-serif" font-size="12">Illustrative model — links purchases, stock movements &amp; COGS automatically</text>
    `,
  },
  {
    filename: 'customer-relationship-management-pipeline.svg',
    category: 'Inventory, Sales & CRM',
    title: 'Building an Effective CRM & Sales Pipeline System',
    subtitle: 'Centralised customer profiles, deal stages, reminders, and visibility.',
    accent: '#0284c7',
    accentSoft: 'rgba(2,132,199,0.2)',
    illustrationSvg: `
      <rect width="520" height="494" rx="20" fill="#ffffff"/>
      <rect width="520" height="54" rx="20" fill="#0f172a"/>
      <rect y="34" width="520" height="20" fill="#0f172a"/>
      <text x="28" y="33" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="700">Sales Pipeline &amp; Customer Hub</text>
      <text x="490" y="33" text-anchor="end" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="11">CRM BOARD</text>

      <!-- 4 Kanban Pipeline Columns -->
      ${[
        ['NEW LEAD', '#2563eb', ['Inbound Quote', 'Referral Call', 'Web Enquiry']],
        ['QUALIFIED', '#0284c7', ['Discovery Done', 'Budget Checked']],
        ['PROPOSAL', '#4f46e5', ['ERP Proposal', 'CRM Scope PDF']],
        ['WON / ACTIVE', '#059669', ['Onboarding', 'Account Live']],
      ]
        .map(
          ([colTitle, colAccent, cards], ci) => `
      <g transform="translate(${24 + ci * 120}, 74)">
        <rect width="112" height="278" rx="12" fill="#f8fafc" stroke="#e2e8f0"/>
        <rect x="8" y="10" width="96" height="24" rx="8" fill="${colAccent}" opacity="0.14"/>
        <text x="56" y="26" text-anchor="middle" fill="${colAccent}" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">${colTitle}</text>
        ${cards
          .map(
            (card, k) => `
        <rect x="8" y="${46 + k * 68}" width="96" height="58" rx="9" fill="#ffffff" stroke="#cbd5e1"/>
        <rect x="16" y="${56 + k * 68}" width="32" height="5" rx="2.5" fill="${colAccent}"/>
        <text x="16" y="${78 + k * 68}" fill="#0f172a" font-family="Inter, sans-serif" font-size="10.5" font-weight="700">${esc(card)}</text>
        <text x="16" y="${94 + k * 68}" fill="#64748b" font-family="Inter, sans-serif" font-size="9.5">Follow-up set</text>`
          )
          .join('')}
      </g>`
        )
        .join('')}

      <!-- Customer Interaction Timeline Strip -->
      <rect x="24" y="370" width="472" height="98" rx="14" fill="#0f172a"/>
      <text x="44" y="398" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">360° CUSTOMER TIMELINE</text>
      <text x="44" y="424" fill="#ffffff" font-family="Inter, sans-serif" font-size="13" font-weight="600">Emails  •  Calls  •  WhatsApp Notes  •  Quotes  •  Invoices</text>
      <text x="44" y="448" fill="#94a3b8" font-family="Inter, sans-serif" font-size="11.5">Automated follow-up reminders prevent leads from slipping through cracks.</text>
    `,
  },
  {
    filename: 'real-time-business-reporting-analytics.svg',
    category: 'Inventory, Sales & CRM',
    title: 'Real-Time Business Reporting & Analytics',
    subtitle: 'Executive KPI dashboards for sales, cash flow, stock, and receivables.',
    accent: '#0284c7',
    accentSoft: 'rgba(2,132,199,0.2)',
    illustrationSvg: `
      <rect width="520" height="494" rx="20" fill="#ffffff"/>
      <rect width="520" height="54" rx="20" fill="#0f172a"/>
      <rect y="34" width="520" height="20" fill="#0f172a"/>
      <text x="28" y="33" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="700">Executive Analytics Dashboard</text>
      <text x="490" y="33" text-anchor="end" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="11">CONCEPTUAL VIEW</text>

      <!-- 4 Conceptual KPI Cards -->
      <rect x="26" y="74" width="110" height="72" rx="12" fill="#eff6ff" stroke="#bfdbfe"/>
      <text x="38" y="96" fill="#1e40af" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">SALES</text>
      <text x="38" y="122" fill="#0f172a" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="800">Live MTD</text>
      <text x="38" y="138" fill="#64748b" font-family="Inter, sans-serif" font-size="9.5">By branch</text>

      <rect x="146" y="74" width="110" height="72" rx="12" fill="#ecfdf5" stroke="#a7f3d0"/>
      <text x="158" y="96" fill="#065f46" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">EXPENSES</text>
      <text x="158" y="122" fill="#0f172a" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="800">Tracked</text>
      <text x="158" y="138" fill="#64748b" font-family="Inter, sans-serif" font-size="9.5">Approved POs</text>

      <rect x="266" y="74" width="110" height="72" rx="12" fill="#f0f9ff" stroke="#bae6fd"/>
      <text x="278" y="96" fill="#0369a1" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">STOCK</text>
      <text x="278" y="122" fill="#0f172a" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="800">Alerts</text>
      <text x="278" y="138" fill="#64748b" font-family="Inter, sans-serif" font-size="9.5">Reorder watch</text>

      <rect x="386" y="74" width="108" height="72" rx="12" fill="#fef3c7" stroke="#fde68a"/>
      <text x="398" y="96" fill="#92400e" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">INVOICES</text>
      <text x="398" y="122" fill="#0f172a" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="800">Ageing</text>
      <text x="398" y="138" fill="#64748b" font-family="Inter, sans-serif" font-size="9.5">30 / 60 / 90d</text>

      <!-- Bar Chart Panel -->
      <rect x="26" y="164" width="468" height="210" rx="14" fill="#f8fafc" stroke="#e2e8f0"/>
      <text x="44" y="192" fill="#0f172a" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="700">Revenue vs Operating Cost Trend (Illustrative)</text>
      <line x1="44" y1="342" x2="474" y2="342" stroke="#cbd5e1"/>
      ${[
        ['M1', 72, 46],
        ['M2', 88, 52],
        ['M3', 80, 48],
        ['M4', 102, 58],
        ['M5', 118, 62],
        ['M6', 132, 68],
      ]
        .map(
          ([lbl, rev, exp], i) => `
      <rect x="${60 + i * 68}" y="${342 - rev}" width="22" height="${rev}" rx="4" fill="#2563eb"/>
      <rect x="${86 + i * 68}" y="${342 - exp}" width="22" height="${exp}" rx="4" fill="#38bdf8"/>
      <text x="${84 + i * 68}" y="360" text-anchor="middle" fill="#64748b" font-family="JetBrains Mono, monospace" font-size="10.5">${lbl}</text>`
        )
        .join('')}

      <rect x="26" y="392" width="468" height="74" rx="14" fill="#0f172a"/>
      <text x="46" y="420" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">DATA QUALITY &amp; ACCESS CONTROL</text>
      <text x="46" y="446" fill="#e2e8f0" font-family="Inter, sans-serif" font-size="12">Role-scoped KPI views • Scheduled PDF/CSV digests • Single source of truth</text>
    `,
  },
  {
    filename: 'scalable-business-system-architecture.svg',
    category: 'Software Architecture',
    title: 'Designing Scalable Business Management Systems',
    subtitle: 'Layered architecture, RBAC, audit trails, observability, and reliability.',
    accent: '#4f46e5',
    accentSoft: 'rgba(79,70,229,0.22)',
    illustrationSvg: `
      <rect width="520" height="494" rx="20" fill="#ffffff"/>
      <text x="28" y="40" fill="#0f172a" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="800">Layered Enterprise Application Stack</text>
      <line x1="28" y1="56" x2="492" y2="56" stroke="#e2e8f0"/>

      ${[
        ['CLIENT LAYER', 'Web Portal, Admin Console & Mobile Apps', '#0284c7', '#f0f9ff'],
        ['API GATEWAY & AUTH', 'HTTPS, Rate Limits, JWT/Session & RBAC Guards', '#2563eb', '#eff6ff'],
        ['DOMAIN & BUSINESS LOGIC', 'Modular Services: ERP, Inventory, HR, Billing', '#4f46e5', '#eef2ff'],
        ['ASYNC JOBS & AUDIT LOG', 'Email Notifications, Reports, Immutable Audit Trail', '#059669', '#ecfdf5'],
        ['DATA & RECOVERY LAYER', 'Relational DB (ACID), Indexes, Automated Backups', '#0f172a', '#f1f5f9'],
      ]
        .map(
          ([title, desc, col, bg], i) => `
      <g transform="translate(28, ${72 + i * 80})">
        ${i < 4 ? `<line x1="232" y1="62" x2="232" y2="80" stroke="#94a3b8" stroke-width="2"/>` : ''}
        <rect width="464" height="62" rx="14" fill="${bg}" stroke="${col}" stroke-opacity="0.35"/>
        <rect x="0" y="0" width="8" height="62" rx="4" fill="${col}"/>
        <text x="24" y="25" fill="${col}" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">${title}</text>
        <text x="24" y="46" fill="#0f172a" font-family="Inter, sans-serif" font-size="13" font-weight="600">${esc(desc)}</text>
      </g>`
        )
        .join('')}
    `,
  },
  {
    filename: 'multi-tenant-saas-architecture.svg',
    category: 'Software Architecture',
    title: 'Understanding Multi-Tenant SaaS Architecture',
    subtitle: 'Tenant isolation patterns, data security, and scalable SaaS design.',
    accent: '#4f46e5',
    accentSoft: 'rgba(79,70,229,0.22)',
    illustrationSvg: `
      <rect width="520" height="494" rx="20" fill="#ffffff"/>
      <text x="28" y="40" fill="#0f172a" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="800">Multi-Tenant Isolation Blueprint</text>
      <line x1="28" y1="56" x2="492" y2="56" stroke="#e2e8f0"/>

      <!-- 3 Tenant Orgs -->
      <rect x="28" y="76" width="142" height="66" rx="12" fill="#eff6ff" stroke="#93c5fd"/>
      <text x="99" y="104" text-anchor="middle" fill="#1e3a8a" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="700">Tenant A</text>
      <text x="99" y="124" text-anchor="middle" fill="#475569" font-family="Inter, sans-serif" font-size="11">Retail Group</text>

      <rect x="189" y="76" width="142" height="66" rx="12" fill="#ecfdf5" stroke="#6ee7b7"/>
      <text x="260" y="104" text-anchor="middle" fill="#065f46" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="700">Tenant B</text>
      <text x="260" y="124" text-anchor="middle" fill="#475569" font-family="Inter, sans-serif" font-size="11">School Network</text>

      <rect x="350" y="76" width="142" height="66" rx="12" fill="#eef2ff" stroke="#a5b4fc"/>
      <text x="421" y="104" text-anchor="middle" fill="#312e81" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="700">Tenant C</text>
      <text x="421" y="124" text-anchor="middle" fill="#475569" font-family="Inter, sans-serif" font-size="11">Logistics Firm</text>

      <!-- Arrows down -->
      <line x1="99" y1="142" x2="180" y2="188" stroke="#2563eb" stroke-width="2"/>
      <line x1="260" y1="142" x2="260" y2="188" stroke="#059669" stroke-width="2"/>
      <line x1="421" y1="142" x2="340" y2="188" stroke="#4f46e5" stroke-width="2"/>

      <!-- Shared App Tier -->
      <rect x="28" y="188" width="464" height="92" rx="16" fill="#0f172a"/>
      <text x="260" y="218" text-anchor="middle" fill="#818cf8" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">SHARED APPLICATION &amp; TENANT RESOLVER</text>
      <text x="260" y="244" text-anchor="middle" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="700">Subdomain / Token Context + Strict Access Policies</text>
      <text x="260" y="266" text-anchor="middle" fill="#94a3b8" font-family="Inter, sans-serif" font-size="11.5">Enforces tenant_id scoping on every query &amp; background job</text>

      <!-- Isolation Models -->
      <line x1="120" y1="280" x2="99" y2="322" stroke="#64748b" stroke-width="2"/>
      <line x1="260" y1="280" x2="260" y2="322" stroke="#64748b" stroke-width="2"/>
      <line x1="400" y1="280" x2="421" y2="322" stroke="#64748b" stroke-width="2"/>

      <rect x="28" y="322" width="142" height="142" rx="14" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="99" y="352" text-anchor="middle" fill="#0f172a" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="800">Shared DB</text>
      <text x="99" y="374" text-anchor="middle" fill="#2563eb" font-family="JetBrains Mono, monospace" font-size="10.5">tenant_id + RLS</text>
      <text x="99" y="402" text-anchor="middle" fill="#475569" font-family="Inter, sans-serif" font-size="11">Lowest cost</text>
      <text x="99" y="422" text-anchor="middle" fill="#475569" font-family="Inter, sans-serif" font-size="11">Fast onboarding</text>
      <text x="99" y="442" text-anchor="middle" fill="#475569" font-family="Inter, sans-serif" font-size="11">Strict query guards</text>

      <rect x="189" y="322" width="142" height="142" rx="14" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="260" y="352" text-anchor="middle" fill="#0f172a" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="800">Separate Schema</text>
      <text x="260" y="374" text-anchor="middle" fill="#059669" font-family="JetBrains Mono, monospace" font-size="10.5">schema_tenant_x</text>
      <text x="260" y="402" text-anchor="middle" fill="#475569" font-family="Inter, sans-serif" font-size="11">Logical boundary</text>
      <text x="260" y="422" text-anchor="middle" fill="#475569" font-family="Inter, sans-serif" font-size="11">Balanced ops</text>
      <text x="260" y="442" text-anchor="middle" fill="#475569" font-family="Inter, sans-serif" font-size="11">Scoped backups</text>

      <rect x="350" y="322" width="142" height="142" rx="14" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="421" y="352" text-anchor="middle" fill="#0f172a" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="800">Separate DB</text>
      <text x="421" y="374" text-anchor="middle" fill="#4f46e5" font-family="JetBrains Mono, monospace" font-size="10.5">Dedicated Store</text>
      <text x="421" y="402" text-anchor="middle" fill="#475569" font-family="Inter, sans-serif" font-size="11">Max isolation</text>
      <text x="421" y="422" text-anchor="middle" fill="#475569" font-family="Inter, sans-serif" font-size="11">Regulated clients</text>
      <text x="421" y="442" text-anchor="middle" fill="#475569" font-family="Inter, sans-serif" font-size="11">Higher infra ops</text>
    `,
  },
  {
    filename: 'choosing-database-enterprise-applications.svg',
    category: 'Software Architecture',
    title: 'Choosing the Right Enterprise Relational Database',
    subtitle: 'Grounded trade-offs across PostgreSQL, MySQL, and Microsoft SQL Server.',
    accent: '#4f46e5',
    accentSoft: 'rgba(79,70,229,0.22)',
    illustrationSvg: `
      <rect width="520" height="494" rx="20" fill="#ffffff"/>
      <text x="28" y="40" fill="#0f172a" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="800">Enterprise RDBMS Evaluation</text>
      <line x1="28" y1="56" x2="492" y2="56" stroke="#e2e8f0"/>

      ${[
        ['PostgreSQL', 'Open-Source Powerhouse', '#2563eb', '#eff6ff', 'ACID, JSONB, RLS, rich indexing, strong standards compliance'],
        ['MySQL', 'Ubiquitous Web Standard', '#0284c7', '#f0f9ff', 'InnoDB transactions, broad hosting ecosystem, fast read workloads'],
        ['SQL Server', 'Microsoft Enterprise Suite', '#4f46e5', '#eef2ff', 'Deep .NET/BI tooling, enterprise security, T-SQL & HA clusters'],
      ]
        .map(
          ([name, tag, col, bg, desc], i) => `
      <g transform="translate(28, ${74 + i * 102})">
        <rect width="464" height="86" rx="14" fill="${bg}" stroke="${col}" stroke-opacity="0.3"/>
        <ellipse cx="44" cy="34" rx="18" ry="8" fill="${col}"/>
        <rect x="26" y="34" width="36" height="22" fill="${col}" opacity="0.85"/>
        <ellipse cx="44" cy="56" rx="18" ry="8" fill="${col}"/>
        <text x="80" y="34" fill="#0f172a" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="800">${name}</text>
        <text x="210" y="33" fill="${col}" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">${tag}</text>
        <text x="80" y="60" fill="#334155" font-family="Inter, sans-serif" font-size="12">${esc(desc)}</text>
      </g>`
        )
        .join('')}

      <rect x="28" y="388" width="464" height="80" rx="14" fill="#0f172a"/>
      <text x="48" y="416" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">CORE SELECTION CRITERIA</text>
      <text x="48" y="442" fill="#f8fafc" font-family="Inter, sans-serif" font-size="12.5">Data Consistency • Transactions • Indexing • Backups • Team Expertise</text>
    `,
  },
  {
    filename: 'building-rest-apis-with-laravel.svg',
    category: 'Technical Tutorials',
    title: 'Building REST APIs with Laravel: Practical Guide',
    subtitle: 'Migrations, Eloquent, Form Requests, Sanctum auth, and API resources.',
    accent: '#0d9488',
    accentSoft: 'rgba(13,148,136,0.22)',
    illustrationSvg: `
      <rect width="520" height="494" rx="20" fill="#0f172a"/>
      <rect width="520" height="44" rx="20" fill="#1e293b"/>
      <rect y="24" width="520" height="20" fill="#1e293b"/>
      <circle cx="24" cy="22" r="5" fill="#f43f5e"/>
      <circle cx="42" cy="22" r="5" fill="#f59e0b"/>
      <circle cx="60" cy="22" r="5" fill="#10b981"/>
      <text x="86" y="27" fill="#cbd5e1" font-family="JetBrains Mono, monospace" font-size="12">routes/api.php — Laravel 11+</text>

      <text x="28" y="84" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="12.5">// Protected REST resource routes</text>
      <text x="28" y="112" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="13">Route::middleware('auth:sanctum')</text>
      <text x="44" y="138" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="13">-&gt;prefix('v1')-&gt;group(function () {</text>
      <text x="60" y="166" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="13">Route::apiResource(</text>
      <text x="76" y="192" fill="#fde68a" font-family="JetBrains Mono, monospace" font-size="13">'products', ProductController::class</text>
      <text x="60" y="218" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="13">);</text>
      <text x="44" y="244" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="13">});</text>

      <!-- Pipeline Cards -->
      <line x1="28" y1="274" x2="492" y2="274" stroke="rgba(148,163,184,0.2)"/>
      <text x="28" y="302" fill="#2dd4bf" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">REQUEST LIFECYCLE</text>

      <rect x="28" y="320" width="144" height="66" rx="12" fill="rgba(255,255,255,0.06)" stroke="rgba(45,212,191,0.35)"/>
      <text x="100" y="348" text-anchor="middle" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700">Sanctum Auth</text>
      <text x="100" y="368" text-anchor="middle" fill="#94a3b8" font-family="Inter, sans-serif" font-size="11">Bearer Token</text>

      <rect x="188" y="320" width="144" height="66" rx="12" fill="rgba(255,255,255,0.06)" stroke="rgba(56,189,248,0.35)"/>
      <text x="260" y="348" text-anchor="middle" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700">FormRequest</text>
      <text x="260" y="368" text-anchor="middle" fill="#94a3b8" font-family="Inter, sans-serif" font-size="11">Strict Validation</text>

      <rect x="348" y="320" width="144" height="66" rx="12" fill="rgba(255,255,255,0.06)" stroke="rgba(52,211,153,0.35)"/>
      <text x="420" y="348" text-anchor="middle" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700">API Resource</text>
      <text x="420" y="368" text-anchor="middle" fill="#94a3b8" font-family="Inter, sans-serif" font-size="11">Clean JSON</text>

      <rect x="28" y="406" width="464" height="58" rx="12" fill="#1e293b"/>
      <text x="48" y="432" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="12">HTTP 201 Created • application/json</text>
      <text x="48" y="452" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="11">{"data": {"id": 104, "sku": "INV-200", "stock": 42}}</text>
    `,
  },
  {
    filename: 'building-business-applications-with-django.svg',
    category: 'Technical Tutorials',
    title: 'Building Business Applications with Django',
    subtitle: 'Models, ORM, permissions, DRF serializers, and inventory workflows.',
    accent: '#0d9488',
    accentSoft: 'rgba(13,148,136,0.22)',
    illustrationSvg: `
      <rect width="520" height="494" rx="20" fill="#0f172a"/>
      <rect width="520" height="44" rx="20" fill="#1e293b"/>
      <rect y="24" width="520" height="20" fill="#1e293b"/>
      <circle cx="24" cy="22" r="5" fill="#f43f5e"/>
      <circle cx="42" cy="22" r="5" fill="#f59e0b"/>
      <circle cx="60" cy="22" r="5" fill="#10b981"/>
      <text x="86" y="27" fill="#cbd5e1" font-family="JetBrains Mono, monospace" font-size="12">inventory/models.py — Django 5.x</text>

      <text x="28" y="84" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="13">class InventoryItem(models.Model):</text>
      <text x="48" y="112" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="12.5">sku = models.CharField(max_length=40, unique=True)</text>
      <text x="48" y="138" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="12.5">name = models.CharField(max_length=160)</text>
      <text x="48" y="164" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="12.5">quantity = models.PositiveIntegerField(default=0)</text>
      <text x="48" y="190" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="12.5">reorder_level = models.PositiveIntegerField()</text>
      <text x="48" y="216" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="12.5">updated_at = models.DateTimeField(auto_now=True)</text>

      <line x1="28" y1="250" x2="492" y2="250" stroke="rgba(148,163,184,0.2)"/>
      <text x="28" y="280" fill="#2dd4bf" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">BATTERIES-INCLUDED BUSINESS STACK</text>

      <rect x="28" y="298" width="222" height="72" rx="12" fill="rgba(255,255,255,0.06)" stroke="rgba(45,212,191,0.35)"/>
      <text x="44" y="326" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="700">Django ORM &amp; Admin</text>
      <text x="44" y="348" fill="#94a3b8" font-family="Inter, sans-serif" font-size="11.5">Migrations, constraints &amp; ops UI</text>

      <rect x="270" y="298" width="222" height="72" rx="12" fill="rgba(255,255,255,0.06)" stroke="rgba(56,189,248,0.35)"/>
      <text x="286" y="326" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="700">Django REST Framework</text>
      <text x="286" y="348" fill="#94a3b8" font-family="Inter, sans-serif" font-size="11.5">Serializers, ViewSets &amp; Auth</text>

      <rect x="28" y="388" width="464" height="76" rx="12" fill="#1e293b"/>
      <text x="48" y="416" fill="#fde68a" font-family="JetBrains Mono, monospace" font-size="11.5">django.contrib.auth + Custom Permissions</text>
      <text x="48" y="442" fill="#cbd5e1" font-family="Inter, sans-serif" font-size="12">Role-based groups • Atomic DB transactions • Automated test suite</text>
    `,
  },
  {
    filename: 'elixir-phoenix-scalable-backend-systems.svg',
    category: 'Technical Tutorials',
    title: 'Elixir & Phoenix for Scalable Backend Systems',
    subtitle: 'BEAM concurrency, OTP supervision trees, Ecto, and real-time Channels.',
    accent: '#0d9488',
    accentSoft: 'rgba(13,148,136,0.22)',
    illustrationSvg: `
      <rect width="520" height="494" rx="20" fill="#0f172a"/>
      <rect width="520" height="44" rx="20" fill="#1e293b"/>
      <rect y="24" width="520" height="20" fill="#1e293b"/>
      <circle cx="24" cy="22" r="5" fill="#f43f5e"/>
      <circle cx="42" cy="22" r="5" fill="#f59e0b"/>
      <circle cx="60" cy="22" r="5" fill="#10b981"/>
      <text x="86" y="27" fill="#cbd5e1" font-family="JetBrains Mono, monospace" font-size="12">BEAM VM • OTP Supervision Architecture</text>

      <!-- Root Supervisor -->
      <rect x="148" y="72" width="224" height="62" rx="14" fill="#134e4a" stroke="#2dd4bf"/>
      <text x="260" y="99" text-anchor="middle" fill="#5eead4" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">OTP SUPERVISOR</text>
      <text x="260" y="121" text-anchor="middle" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="700">Fault-Tolerant Root Tree</text>

      <line x1="260" y1="134" x2="98" y2="180" stroke="#2dd4bf" stroke-width="2"/>
      <line x1="260" y1="134" x2="260" y2="180" stroke="#38bdf8" stroke-width="2"/>
      <line x1="260" y1="134" x2="422" y2="180" stroke="#818cf8" stroke-width="2"/>

      <rect x="28" y="180" width="140" height="74" rx="12" fill="rgba(255,255,255,0.06)" stroke="#2dd4bf" stroke-opacity="0.45"/>
      <text x="98" y="210" text-anchor="middle" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="700">Phoenix API</text>
      <text x="98" y="232" text-anchor="middle" fill="#94a3b8" font-family="Inter, sans-serif" font-size="11">Plug Pipelines</text>

      <rect x="190" y="180" width="140" height="74" rx="12" fill="rgba(255,255,255,0.06)" stroke="#38bdf8" stroke-opacity="0.45"/>
      <text x="260" y="210" text-anchor="middle" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="700">Channels / Live</text>
      <text x="260" y="232" text-anchor="middle" fill="#94a3b8" font-family="Inter, sans-serif" font-size="11">PubSub Sockets</text>

      <rect x="352" y="180" width="140" height="74" rx="12" fill="rgba(255,255,255,0.06)" stroke="#818cf8" stroke-opacity="0.45"/>
      <text x="422" y="210" text-anchor="middle" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="700">GenServer Pool</text>
      <text x="422" y="232" text-anchor="middle" fill="#94a3b8" font-family="Inter, sans-serif" font-size="11">Isolated Workers</text>

      <!-- Elixir Snippet -->
      <rect x="28" y="276" width="464" height="190" rx="14" fill="#1e293b"/>
      <text x="46" y="306" fill="#2dd4bf" font-family="JetBrains Mono, monospace" font-size="12.5">defmodule Ledger.SettlementWorker do</text>
      <text x="64" y="332" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="12.5">use GenServer</text>
      <text x="64" y="362" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="12.5">def handle_cast({:dispatch, tx}, state) do</text>
      <text x="82" y="388" fill="#fde68a" font-family="JetBrains Mono, monospace" font-size="12.5">Phoenix.PubSub.broadcast(App.PubSub, "tx", tx)</text>
      <text x="82" y="414" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="12.5">{:noreply, state}</text>
      <text x="64" y="440" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="12.5">end</text>
      <text x="46" y="458" fill="#2dd4bf" font-family="JetBrains Mono, monospace" font-size="12.5">end</text>
    `,
  },
];

for (const item of visuals) {
  renderCardFrame(item);
}

console.log(`Generated ${visuals.length} bespoke 1200x630 featured SVG visuals in ${OUT_DIR}`);
