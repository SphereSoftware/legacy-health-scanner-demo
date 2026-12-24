import type { ReactNode } from 'react';
import type { Platform } from '@lhs/contracts';
import { PLATFORMS } from '@lhs/contracts';
import { PLATFORM_KIND, PLATFORM_LABELS } from '../labels';

export interface PlatformPickerProps {
  current: Platform;
  /** Renders the link for one platform, so each app can use its own router. */
  renderLink: (platform: Platform, className: string, children: ReactNode, current: boolean) => ReactNode;
  label?: string;
}

/** Four platforms as a row of tabs-like links. The current one is marked for screen readers too. */
export function PlatformPicker({ current, renderLink, label = 'Choose a platform' }: PlatformPickerProps) {
  return (
    <nav aria-label={label}>
      <ul className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        {PLATFORMS.map((p) => {
          const active = p === current;
          const cls = `flex items-center justify-between gap-3 rounded-card border px-4 py-2.5 text-sm font-semibold no-underline sm:justify-start ${
            active ? 'border-brand-strong bg-brand-strong text-white' : 'border-surface-3 bg-surface text-ink hover:border-brand-strong'}`;
          return (
            <li key={p}>
              {renderLink(p, cls, (
                <>
                  <span>{PLATFORM_LABELS[p]}</span>
                  <span className={`rounded-pill px-2 py-0.5 text-xs ${active ? 'bg-white/20 text-white' : 'bg-surface-2 text-ink-muted'}`}>{PLATFORM_KIND[p]}</span>
                </>
              ), active)}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
