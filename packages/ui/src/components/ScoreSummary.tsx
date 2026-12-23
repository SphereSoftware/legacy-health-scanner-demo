import type { Band, ScanSummary } from '@lhs/contracts';
import { BAND_LABELS } from '../labels';
import { daysBetween, formatDate } from '../format';

const BAND_MARKER: Record<Band, string> = {
  healthy: 'bg-success',
  'needs-attention': 'bg-warning',
  'at-risk': 'bg-warning',
  critical: 'bg-danger',
};

/** The focus of the result screen: score, band, coverage and data date. */
export function ScoreSummary({ summary }: { summary: ScanSummary }) {
  const stale = daysBetween(summary.lifecycleDataDate, summary.scannedAt) > 90;
  const hasCritical = summary.findingCounts.critical > 0;
  return (
    <section aria-labelledby="score-heading" className="rounded-card border border-surface-3 bg-surface p-6 sm:p-8">
      <h2 id="score-heading" className="text-sm font-semibold uppercase tracking-wide text-ink-muted">Health score</h2>
      {summary.score === null || summary.band === null ? (
        <p className="mt-4 text-lg">No score: none of the checks could run on the files provided.</p>
      ) : (
        <div className="mt-3 flex flex-wrap items-end gap-x-6 gap-y-3">
          <p className="leading-none">
            <span className="text-7xl font-semibold tabular-nums sm:text-8xl">{summary.score}</span>
            <span className="ml-1 text-2xl text-ink-muted">/ 100</span>
          </p>
          <p className="mb-2 inline-flex items-center gap-2 rounded-pill bg-surface-2 px-3 py-1 text-base font-semibold">
            <span className={`h-2.5 w-2.5 rounded-full ${BAND_MARKER[summary.band]}`} aria-hidden="true" />
            {BAND_LABELS[summary.band]}
          </p>
        </div>
      )}
      <dl className="mt-6 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
        <div className="flex gap-2">
          <dt className="text-ink-muted">Coverage</dt>
          <dd className="font-semibold">{summary.checksRun} of {summary.checksTotal} checks ran</dd>
        </div>
        <div className="flex gap-2">
          <dt className="text-ink-muted">Lifecycle data from</dt>
          <dd className="font-semibold">{formatDate(summary.lifecycleDataDate)}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="text-ink-muted">Scanned</dt>
          <dd className="font-semibold">{formatDate(summary.scannedAt)}</dd>
        </div>
        {summary.systemCount > 0 && (
          <div className="flex gap-2">
            <dt className="text-ink-muted">Systems</dt>
            <dd className="font-semibold">{summary.systemCount}</dd>
          </div>
        )}
      </dl>
      {hasCritical && summary.score !== null && (
        <p className="mt-4 text-sm text-ink-muted">A critical finding limits the score to 79 or less.</p>
      )}
      {stale && (
        <p className="mt-4 rounded-card bg-tint p-3 text-sm">
          The lifecycle data is more than 90 days old. Newer support dates may exist.
        </p>
      )}
    </section>
  );
}
