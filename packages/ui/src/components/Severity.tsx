import type { Severity } from '@lhs/contracts';
import { SEVERITY_LABELS } from '../labels';

/** Marker shape and fill per severity. Color is never the only signal: the word is always shown. */
const MARKERS: Record<Severity, { shape: string; className: string }> = {
  critical: { shape: 'M2 2h8v8H2z', className: 'fill-danger' },
  high: { shape: 'M6 1.5l5 9H1z', className: 'fill-warning' },
  medium: { shape: 'M6 1.5a4.5 4.5 0 1 1 0 9a4.5 4.5 0 0 1 0-9z', className: 'fill-brand' },
  low: { shape: 'M6 2.5a3.5 3.5 0 1 1 0 7a3.5 3.5 0 0 1 0-7z', className: 'fill-none stroke-ink-muted stroke-[1.5]' },
};

export function SeverityMarker({ severity }: { severity: Severity }) {
  const m = MARKERS[severity];
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true" className="shrink-0">
      <path d={m.shape} className={m.className} />
    </svg>
  );
}

export function SeverityBadge({ severity }: { severity: Severity }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-pill border border-surface-3 bg-surface px-2.5 py-0.5 text-xs font-semibold text-ink">
      <SeverityMarker severity={severity} />
      {SEVERITY_LABELS[severity]}
    </span>
  );
}

export function SeverityCounts({ counts }: { counts: Record<Severity, number> }) {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Findings by severity">
      {(Object.keys(SEVERITY_LABELS) as Severity[]).map((s) => (
        <li key={s} className="flex items-center gap-2 text-sm">
          <SeverityMarker severity={s} />
          <span className="font-semibold tabular-nums">{counts[s]}</span>
          <span className="text-ink-muted">{SEVERITY_LABELS[s]}</span>
        </li>
      ))}
    </ul>
  );
}
