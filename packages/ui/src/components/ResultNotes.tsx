import type { ScanSummary } from '@lhs/contracts';

/** What was not scored and why: unrecognized products, skipped checks, skipped rows, notices. */
export function ResultNotes({ summary }: { summary: ScanSummary }) {
  const { unrecognized, checksSkipped, skippedRows, notices } = summary;
  if (unrecognized.length + checksSkipped.length + skippedRows.length + notices.length === 0) return null;
  return (
    <section aria-labelledby="notes-heading" className="space-y-6">
      <h2 id="notes-heading" className="text-xl font-semibold">What was not scored</h2>
      {unrecognized.length > 0 && (
        <div>
          <h3 className="font-semibold">Not recognized, not scored</h3>
          <p className="text-sm text-ink-muted">These products are not in the scanner's lifecycle data, so they are left out rather than guessed.</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
            {unrecognized.map((u, i) => (
              <li key={i}>{u.product} {u.version} <span className="text-ink-muted">({u.system})</span></li>
            ))}
          </ul>
        </div>
      )}
      {checksSkipped.length > 0 && (
        <div>
          <h3 className="font-semibold">Checks that did not run</h3>
          <ul className="mt-2 space-y-1 text-sm">
            {checksSkipped.map((c) => (
              <li key={c.checkId}><span className="font-mono">{c.checkId}</span>: {c.reason}</li>
            ))}
          </ul>
        </div>
      )}
      {skippedRows.length > 0 && (
        <div>
          <h3 className="font-semibold">Inventory rows that were skipped</h3>
          <ul className="mt-2 space-y-1 text-sm">
            {skippedRows.map((r, i) => (
              <li key={i}>Line {r.line}{r.field !== '*' ? `, ${r.field}` : ''}: {r.reason}</li>
            ))}
          </ul>
        </div>
      )}
      {notices.length > 0 && (
        <div>
          <h3 className="font-semibold">Notes</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
            {notices.map((n, i) => <li key={i}>{n.message}</li>)}
          </ul>
        </div>
      )}
    </section>
  );
}
