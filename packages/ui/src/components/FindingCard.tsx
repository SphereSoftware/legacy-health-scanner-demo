import type { ReactNode } from 'react';
import type { Finding } from '@lhs/contracts';
import { CATEGORY_LABELS, EFFECT_LABELS } from '../labels';
import { formatDate } from '../format';
import { SeverityBadge } from './Severity';

/** The business effect, shown before any technical detail. */
export function BusinessEffect({ finding, compact = false }: { finding: Finding; compact?: boolean }) {
  return (
    <p className={`flex gap-2 ${compact ? 'text-sm' : 'rounded-card bg-tint p-4 text-base'}`}>
      <span className="shrink-0 font-semibold text-brand-strong">
        {EFFECT_LABELS[finding.effectArea]}:
      </span>
      <span>{finding.businessEffect}</span>
    </p>
  );
}

/** Affected items, with "and N more" when the list was cut. */
export function affectedText(finding: Finding): string {
  const more = finding.affectedCount - finding.affected.length;
  return `${finding.affected.join(', ')}${more > 0 ? `, and ${more} more` : ''}`;
}

export function FindingBody({ finding, showEffect = true }: { finding: Finding; showEffect?: boolean }) {
  return (
    <div className="space-y-4 text-sm leading-relaxed">
      {showEffect && <BusinessEffect finding={finding} />}
      <div>
        <h4 className="font-semibold">Why it matters</h4>
        <p className="mt-1">{finding.whyItMatters}</p>
      </div>
      <div>
        <h4 className="font-semibold">Next step</h4>
        <p className="mt-1">{finding.nextStep}</p>
      </div>
      {finding.affected.length > 0 && (
        <div>
          <h4 className="font-semibold">Affected ({finding.affectedCount})</h4>
          <p className="mt-1 break-words">{affectedText(finding)}</p>
        </div>
      )}
      <div>
        <h4 className="font-semibold">Evidence</h4>
        <ul className="mt-1 space-y-1">
          {finding.evidence.map((e, i) => (
            <li key={i} className="rounded bg-surface-2 px-3 py-2">
              <span className="block break-words">{e.detail}</span>
              <span className="block break-all font-mono text-xs text-ink-muted">{e.source}, {e.location}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="text-ink-muted">
        Confidence: {finding.confidence === 'confirmed' ? 'confirmed from the export' : 'needs confirmation with your team'}
        {finding.deadline ? `. Vendor date: ${formatDate(finding.deadline)}` : ''}.
      </p>
    </div>
  );
}

export interface FindingCardProps {
  finding: Finding;
  /** Position in the ranked list, shown before the title. */
  rank?: number;
  /** Optional link to a detail page, for example "View details". */
  detailLink?: ReactNode;
  defaultOpen?: boolean;
}

/** A finding that leads with its business effect and expands to the technical detail. */
export function FindingCard({ finding, rank, detailLink, defaultOpen = false }: FindingCardProps) {
  return (
    <details className="group rounded-card border border-surface-3 bg-surface" open={defaultOpen}>
      <summary className="flex cursor-pointer list-none flex-col gap-2 p-4 sm:flex-row sm:items-start sm:gap-4 [&::-webkit-details-marker]:hidden">
        <span className="flex items-center gap-3">
          {rank !== undefined && <span className="w-6 text-right text-sm tabular-nums text-ink-muted">{rank}.</span>}
          <SeverityBadge severity={finding.severity} />
        </span>
        <span className="flex-1 space-y-1">
          <span className="block font-semibold">{finding.title}</span>
          <span className="block"><BusinessEffect finding={finding} compact /></span>
          <span className="block text-sm text-ink-muted">{CATEGORY_LABELS[finding.category]}</span>
        </span>
        <span className="text-sm font-semibold text-brand-strong" aria-hidden="true">
          <span className="group-open:hidden">Show details</span>
          <span className="hidden group-open:inline">Hide details</span>
        </span>
      </summary>
      <div className="border-t border-surface-3 p-4">
        <FindingBody finding={finding} showEffect={false} />
        {detailLink && <div className="mt-4">{detailLink}</div>}
      </div>
    </details>
  );
}
