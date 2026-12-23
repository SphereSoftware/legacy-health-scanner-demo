import type { ReactNode } from 'react';

export function ButtonLink({ href, children, variant = 'primary', external = false }: {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  external?: boolean;
}) {
  const cls = variant === 'primary'
    ? 'bg-brand-strong text-white hover:bg-brand-deep'
    : 'border border-brand-strong bg-surface text-brand-strong hover:bg-tint';
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center rounded-pill px-5 py-2.5 text-sm font-semibold no-underline ${cls}`}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}

/** Product header. The Sphere name is text until logo files are supplied. */
export function SiteHeader({ homeLink, badge, nav, action }: {
  homeLink: ReactNode;
  badge?: ReactNode;
  nav?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <header className="border-b border-surface-3 bg-surface">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3 sm:px-6">
        {homeLink}
        {badge}
        <div className="ml-auto flex items-center gap-4">{action}</div>
        {nav && <div className="w-full">{nav}</div>}
      </div>
    </header>
  );
}

/** Text logo. */
export function Wordmark({ product = 'Legacy Health Scanner' }: { product?: string }) {
  return (
    <span className="flex items-baseline gap-2">
      <span className="text-lg font-bold tracking-tight text-ink">Sphere</span>
      <span className="font-accent text-base italic text-ink-muted">{product}</span>
    </span>
  );
}

export function SampleDataLabel() {
  return (
    <span className="inline-flex items-center gap-2 rounded-pill bg-tint px-3 py-1 text-xs font-semibold text-ink">
      <span className="h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
      Sample data: fictional company
    </span>
  );
}

export function SiteFooter({ children }: { children?: ReactNode }) {
  return (
    <footer className="mt-16 border-t border-surface-3 bg-surface-2">
      <div className="mx-auto max-w-6xl space-y-2 px-4 py-6 text-sm text-ink-muted sm:px-6">{children}</div>
    </footer>
  );
}
