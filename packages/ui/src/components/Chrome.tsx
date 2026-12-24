import type { ReactNode } from 'react';
import { SAMPLE_LABEL } from '../labels';
import { SphereLogo } from './SphereLogo';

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

/** Product header with the Sphere logo and product name. */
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

/** The official Sphere logo, followed by the product name in text. */
export function Wordmark({ product = 'Legacy Health Scanner' }: { product?: string }) {
  return (
    <span className="flex items-center gap-3">
      <SphereLogo className="h-5 w-auto sm:h-6" />
      <span className="border-l border-surface-3 pl-3 font-accent text-base italic text-ink-muted">{product}</span>
    </span>
  );
}

export function SampleDataLabel() {
  return (
    <span className="inline-flex items-center gap-2 rounded-pill bg-tint px-3 py-1 text-xs font-semibold text-ink">
      <span className="h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
      {SAMPLE_LABEL}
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
