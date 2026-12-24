import type { ReactNode } from 'react';
import type { ReleaseStatus, ScanSummary } from '@lhs/contracts';
import { PLATFORM_FULL_NAMES } from '../labels';
import { formatDate, plural } from '../format';
import { BAND_MEANING } from './bands';
import { ScoreGauge } from './ScoreGauge';

/** One sentence on the release's support, with its date when known. */
function releaseText(r: ReleaseStatus): string {
  const on = r.endsOn ? formatDate(r.endsOn) : null;
  if (r.status === 'unknown' || !on) return 'Support dates not known';
  if (r.status === 'ended') return `Mainstream maintenance ended on ${on}`;
  if (r.status === 'ending-soon') return `Mainstream maintenance ends soon, on ${on}`;
  return `In mainstream maintenance until ${on}`;
}

/** The focus of the result: a large gauge, what the band means, and what the scan covered. */
export function ScoreSummary({ summary, heading = 'Health score', aside }: { summary: ScanSummary; heading?: string; aside?: ReactNode }) {
  const { contents, release } = summary;
  return (
    <section aria-labelledby="score-heading" className="rounded-card border border-surface-3 bg-surface p-6 sm:p-8">
      <h2 id="score-heading" className="text-sm font-semibold uppercase tracking-wide text-ink-muted">{heading}</h2>
      <div className="mt-4 grid items-center gap-8 md:grid-cols-[minmax(0,22rem)_1fr]">
        {summary.score === null || summary.band === null ? (
          <p className="text-lg">No score: none of the checks could run on this export.</p>
        ) : (
          <div className="flex flex-col items-center">
            <ScoreGauge score={summary.score} band={summary.band} />
          </div>
        )}
        <div className="space-y-4">
          {summary.band && <p className="text-lg font-semibold leading-snug">{BAND_MEANING[summary.band]}</p>}
          <dl className="grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
            <div className="flex gap-2"><dt className="text-ink-muted">Platform</dt><dd className="font-semibold">{PLATFORM_FULL_NAMES[summary.platform]}</dd></div>
            <div className="flex gap-2"><dt className="text-ink-muted">Coverage</dt><dd className="font-semibold">{summary.checksRun} of {summary.checksTotal} checks ran</dd></div>
            <div className="flex gap-2"><dt className="text-ink-muted">Read</dt><dd className="font-semibold">{plural(contents.codeUnits, 'code unit', 'code units')}, {plural(contents.customFields, 'custom field', 'custom fields')}, {plural(contents.integrations, 'integration', 'integrations')}</dd></div>
            <div className="flex gap-2"><dt className="text-ink-muted">Scanned</dt><dd className="font-semibold">{formatDate(summary.scannedAt)}</dd></div>
          </dl>
          {release && (
            <p className="rounded-card bg-surface-2 p-3 text-sm">
              <strong>{release.name}</strong>: {releaseText(release)}.{' '}
              <span className="text-ink-muted">{release.note}</span>
            </p>
          )}
          {summary.findingCounts.critical > 0 && summary.score !== null && (
            <p className="text-sm text-ink-muted">A critical finding limits the score to 79 or less.</p>
          )}
          {aside}
        </div>
      </div>
    </section>
  );
}
