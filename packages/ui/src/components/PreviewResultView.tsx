import type { ReactNode } from 'react';
import type { Category, PreviewResult } from '@lhs/contracts';
import { DISCLAIMER } from '../labels';
import { plural } from '../format';
import { ButtonLink } from './Chrome';
import { CategoryCards } from './CategoryCards';
import { FindingCard } from './FindingCard';
import { ResultNotes } from './ResultNotes';
import { ScoreSummary } from './ScoreSummary';
import { SeverityCounts } from './Severity';

export interface PreviewResultViewProps {
  result: PreviewResult;
  fullReportUrl: string;
  /** Extra actions beside the full report button, such as Save summary and Print. */
  actions?: ReactNode;
  renderCategoryLink?: (category: Category, children: ReactNode) => ReactNode;
  /** Text under the full report button. */
  note?: string;
}

export const DEFAULT_FULL_REPORT_NOTE = 'Nothing is sent automatically. You can attach the saved summary when you contact us.';

/**
 * The preview result screen, shared by the demo's preview page and the preview app.
 * Shows what it hides as a real count (rule 7).
 */
export function PreviewResultView({ result, fullReportUrl, actions, renderCategoryLink, note = DEFAULT_FULL_REPORT_NOTE }: PreviewResultViewProps) {
  const { summary, topFindings, hiddenFindingCount } = result;
  return (
    <div className="space-y-10">
      <ScoreSummary summary={summary} />
      <CategoryCards categories={summary.categories} {...(renderCategoryLink ? { renderLink: renderCategoryLink } : {})} />

      <section aria-labelledby="top-heading" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="top-heading" className="text-xl font-semibold">
            {topFindings.length === 0 ? 'No findings' : `Top ${topFindings.length === 1 ? 'finding' : `${topFindings.length} findings`}`}
          </h2>
          <SeverityCounts counts={summary.findingCounts} />
        </div>
        {topFindings.length === 0 && (
          <p className="text-sm">The checks that ran found nothing to report. See below for anything that was not checked.</p>
        )}
        <ol className="space-y-3">
          {topFindings.map((f, i) => (
            <li key={f.id}><FindingCard finding={f} rank={i + 1} /></li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="full-heading" className="rounded-card bg-tint p-6">
        <h2 id="full-heading" className="text-xl font-semibold">
          {hiddenFindingCount > 0
            ? `${plural(hiddenFindingCount, 'more finding', 'more findings')} in the full report`
            : 'The full report'}
        </h2>
        <p className="mt-2 text-sm">
          {hiddenFindingCount > 0
            ? 'The full report lists every finding, with effort estimates and a recommended order of fixes, set by a Sphere engineer. It is free of charge.'
            : 'The full report adds effort estimates and a recommended order of fixes, set by a Sphere engineer after a review. It is free of charge.'}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <ButtonLink href={fullReportUrl} external>Get the full report</ButtonLink>
          {actions}
        </div>
        <p className="mt-3 text-sm text-ink-muted">{note}</p>
      </section>

      <ResultNotes summary={summary} />
      <p className="text-sm text-ink-muted">{DISCLAIMER}</p>
    </div>
  );
}
