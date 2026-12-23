import type { ScoringMethod } from '@lhs/contracts';
import { CATEGORY_LABELS, SEVERITY_LABELS } from '../labels';
import { formatDate } from '../format';

/** "How the score works". */
export function ScoreMethod({ method, lifecycleDataDate }: { method: ScoringMethod; lifecycleDataDate: string }) {
  const severities = ['critical', 'high', 'medium', 'low'] as const;
  return (
    <section aria-labelledby="method-heading" className="space-y-5 text-sm leading-relaxed">
      <h2 id="method-heading" className="text-xl font-semibold">How the score works</h2>
      <p>
        The score runs from 0 to 100. Higher is healthier. The check weights are Sphere's own judgment,
        not an industry standard.
      </p>
      <ol className="list-decimal space-y-2 pl-5">
        <li>
          Each check looks at a set of subjects: components for the support checks, the configuration
          file for the security checks, and systems for the delivery check.
        </li>
        <li>
          A subject scores the points of its worst finding in that check:{' '}
          {severities.map((s) => `${SEVERITY_LABELS[s].toLowerCase()} ${method.points[s]}`).join(', ')}, and {method.points.pass} if it passes.
        </li>
        <li>A check scores the average of its lowest subject score and its mean subject score, so one bad subject always shows.</li>
        <li>The overall score is the weighted mean of the checks that ran, rounded once at the end. Checks that did not run are left out, not counted as passes.</li>
        <li>Any critical finding limits the overall score to {method.criticalCap}.</li>
      </ol>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-left">
          <caption className="sr-only">Checks and their weights</caption>
          <thead>
            <tr className="border-b border-surface-3 text-ink-muted">
              <th scope="col" className="py-2 pr-3 font-semibold">Check</th>
              <th scope="col" className="py-2 pr-3 font-semibold">Category</th>
              <th scope="col" className="py-2 pr-3 font-semibold">Reads</th>
              <th scope="col" className="py-2 text-right font-semibold">Weight</th>
            </tr>
          </thead>
          <tbody>
            {method.checks.map((c) => (
              <tr key={c.checkId} className="border-b border-surface-3">
                <td className="py-2 pr-3"><span className="font-mono text-ink-muted">{c.checkId}</span> {c.name}</td>
                <td className="py-2 pr-3">{CATEGORY_LABELS[c.category]}</td>
                <td className="py-2 pr-3">{c.input}</td>
                <td className="py-2 text-right tabular-nums">{c.weight}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div>
        <h3 className="font-semibold">Bands</h3>
        <ul className="mt-1 space-y-0.5">
          {method.bands.map((b, i) => {
            const max = i === 0 ? 100 : (method.bands[i - 1]?.min ?? 101) - 1;
            return <li key={b.band}>{b.min} to {max}: {b.label}</li>;
          })}
        </ul>
      </div>
      <p className="text-ink-muted">
        Support dates come from endoflife.date, snapshot of {formatDate(lifecycleDataDate)}. The scanner never looks them up online.
      </p>
    </section>
  );
}
