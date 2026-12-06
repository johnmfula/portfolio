import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'accent' | 'outline';
  className?: string;
}

export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  const variantClasses = {
    default: 'border-white/10 bg-white/[0.04] text-ink-secondary',
    accent: 'border-accent/30 bg-accent/10 text-accent',
    outline: 'border-white/15 bg-transparent text-ink-secondary',
  }[variant];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-medium ${variantClasses} ${className}`}
    >
      {children}
    </span>
  );
}
