import type { ReactNode } from 'react';
import type { Finding } from '@lhs/contracts';
import { CATEGORY_LABELS } from '../labels';
import { formatDate } from '../format';
import { SeverityBadge } from './Severity';

export function FindingBody({ finding }: { finding: Finding }) {
  return (
    <div className="space-y-4 text-sm leading-relaxed">
      <div>
        <h4 className="font-semibold">Why it matters</h4>
        <p className="mt-1">{finding.whyItMatters}</p>
      </div>
      <div>
        <h4 className="font-semibold">Next step</h4>
        <p className="mt-1">{finding.nextStep}</p>
      </div>
      {finding.affectedSystems.length > 0 && (
        <div>
          <h4 className="font-semibold">Affected systems</h4>
          <p className="mt-1">{finding.affectedSystems.join(', ')}</p>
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
        Confidence: {finding.confidence === 'confirmed' ? 'confirmed from the files' : 'needs confirmation'}
        {finding.supportEnded ? `. Support ended ${formatDate(finding.supportEnded)}` : ''}.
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

/** A finding that expands to show why it matters, the next step, evidence and confidence. */
export function FindingCard({ finding, rank, detailLink, defaultOpen = false }: FindingCardProps) {
  return (
    <details className="group rounded-card border border-surface-3 bg-surface" open={defaultOpen}>
      <summary className="flex cursor-pointer list-none flex-col gap-2 p-4 sm:flex-row sm:items-start sm:gap-4 [&::-webkit-details-marker]:hidden">
        <span className="flex items-center gap-3">
          {rank !== undefined && <span className="w-6 text-right text-sm tabular-nums text-ink-muted">{rank}.</span>}
          <SeverityBadge severity={finding.severity} />
        </span>
        <span className="flex-1">
          <span className="block font-semibold">{finding.title}</span>
          <span className="mt-0.5 block text-sm text-ink-muted">
            {CATEGORY_LABELS[finding.category]}
            {finding.affectedSystems.length > 0 ? ` · ${finding.affectedSystems.join(', ')}` : ''}
          </span>
        </span>
        <span className="text-sm font-semibold text-brand-strong" aria-hidden="true">
          <span className="group-open:hidden">Show details</span>
          <span className="hidden group-open:inline">Hide details</span>
        </span>
      </summary>
      <div className="border-t border-surface-3 p-4">
        <FindingBody finding={finding} />
        {detailLink && <div className="mt-4">{detailLink}</div>}
      </div>
    </details>
  );
}
