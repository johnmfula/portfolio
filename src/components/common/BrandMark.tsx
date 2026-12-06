import { SITE_META } from '@/data/portfolioData';

interface BrandMarkProps {
  showRole?: boolean;
}

export function BrandMark({ showRole = false }: BrandMarkProps) {
  return (
    <span className="inline-flex items-center gap-3">
      <span
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-emerald-600 font-display text-sm font-extrabold tracking-tight text-accent-ink shadow-sm shadow-accent/25"
        aria-hidden="true"
      >
        {SITE_META.shortName}
      </span>
      <span className="flex flex-col text-left leading-tight">
        <span className="font-display text-base font-bold tracking-tight text-ink">
          {SITE_META.name}
        </span>
        {showRole && (
          <span className="font-mono text-[11px] text-ink-muted">
            Full Stack Engineer
          </span>
        )}
      </span>
    </span>
  );
}
