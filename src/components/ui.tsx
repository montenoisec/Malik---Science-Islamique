/** Briques d'interface partagées par tous les modules. */

import type { ReactNode, ButtonHTMLAttributes } from 'react';

export function cx(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(' ');
}

// ---------------------------------------------------------------------------

export function Card({
  children,
  className,
  as: Tag = 'div',
}: {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'section' | 'article' | 'li';
}) {
  return (
    <Tag
      className={cx(
        'rounded-2xl border p-5',
        'border-[var(--border)] bg-[var(--bg-raised)]',
        className
      )}
    >
      {children}
    </Tag>
  );
}

// ---------------------------------------------------------------------------

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
};

export function Button({
  variant = 'secondary',
  size = 'md',
  className,
  ...props
}: ButtonProps) {
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-5 py-3 text-base',
  };

  const variants = {
    primary: 'bg-[var(--accent)] text-[var(--accent-fg)] hover:opacity-90',
    secondary:
      'border border-[var(--border)] bg-[var(--bg-raised)] hover:bg-[var(--bg-sunken)]',
    ghost: 'hover:bg-[var(--bg-sunken)]',
    danger: 'border border-red-500/40 text-red-600 dark:text-red-400 hover:bg-red-500/10',
  };

  return (
    <button
      className={cx(
        'rounded-xl font-medium transition-colors',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]',
        'disabled:cursor-not-allowed disabled:opacity-40',
        sizes[size],
        variants[variant],
        className
      )}
      {...props}
    />
  );
}

// ---------------------------------------------------------------------------

export function ProgressBar({
  value,
  max = 100,
  label,
  className,
}: {
  value: number;
  max?: number;
  label?: string;
  className?: string;
}) {
  const pct = max === 0 ? 0 : Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className={className}>
      <div
        className="h-2 overflow-hidden rounded-full bg-[var(--bg-sunken)]"
        role="progressbar"
        aria-valuenow={Math.round(pct)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
      >
        <div
          className="h-full rounded-full bg-[var(--accent)] transition-[width] duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------

export function Badge({
  children,
  tone = 'neutral',
}: {
  children: ReactNode;
  tone?: 'neutral' | 'accent' | 'warn';
}) {
  const tones = {
    neutral: 'bg-[var(--bg-sunken)] text-[var(--fg-muted)]',
    accent: 'bg-[var(--accent-soft)] text-[var(--accent)]',
    warn: 'bg-amber-500/15 text-amber-700 dark:text-amber-400',
  };
  return (
    <span className={cx('rounded-full px-2 py-0.5 text-xs font-medium', tones[tone])}>
      {children}
    </span>
  );
}

// ---------------------------------------------------------------------------

export function PageTitle({
  titre,
  sous,
  actions,
}: {
  titre: string;
  sous?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{titre}</h1>
        {sous && <p className="mt-1 text-sm text-[var(--fg-muted)]">{sous}</p>}
      </div>
      {actions && <div className="flex gap-2">{actions}</div>}
    </header>
  );
}

// ---------------------------------------------------------------------------

export function Vide({ titre, children }: { titre: string; children?: ReactNode }) {
  return (
    <Card className="text-center">
      <p className="font-medium">{titre}</p>
      {children && <div className="mt-2 text-sm text-[var(--fg-muted)]">{children}</div>}
    </Card>
  );
}

export function Chargement({ quoi = 'Chargement' }: { quoi?: string }) {
  return (
    <div className="flex items-center justify-center gap-3 py-16 text-sm text-[var(--fg-muted)]">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-[var(--border)] border-t-[var(--accent)]" />
      {quoi}…
    </div>
  );
}

export function Erreur({ message }: { message: string }) {
  return (
    <Card className="border-red-500/40">
      <p className="text-sm text-red-600 dark:text-red-400">{message}</p>
    </Card>
  );
}
