import type { ScanSummary } from '@lhs/contracts';

/** What was not scored and why: skipped checks and notices. */
export function ResultNotes({ summary }: { summary: ScanSummary }) {
  const { checksSkipped, notices } = summary;
  if (checksSkipped.length + notices.length === 0) return null;
  return (
    <section aria-labelledby="notes-heading" className="space-y-6">
      <h2 id="notes-heading" className="text-xl font-semibold">What was not scored</h2>
      {checksSkipped.length > 0 && (
        <div>
          <h3 className="font-semibold">Checks that did not run</h3>
          <p className="text-sm text-ink-muted">They are left out of the score, not counted as passes.</p>
          <ul className="mt-2 space-y-1 text-sm">
            {checksSkipped.map((c) => (
              <li key={c.checkId}><span className="font-mono">{c.checkId}</span>: {c.reason}</li>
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
