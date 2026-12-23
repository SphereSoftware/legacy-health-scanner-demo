import { Link } from 'react-router';
import { CategoryTiles, DISCLAIMER, ScoreSummary, SeverityCounts } from '@lhs/ui';
import { PageHeading } from '../Layout';
import { summary } from '../data';

export function Score() {
  return (
    <div className="space-y-8">
      <PageHeading eyebrow="Harborline Supplies" title="Health score" lead="One number for the whole estate, with the five areas behind it." />
      <ScoreSummary summary={summary} />
      <section aria-labelledby="cat-heading" className="space-y-3">
        <h2 id="cat-heading" className="text-xl font-semibold">By category</h2>
        <CategoryTiles
          categories={summary.categories}
          renderLink={(category, children) => (
            <Link to={`/categories/${category}`} className="block h-full text-ink no-underline hover:[&>div]:border-brand-strong">{children}</Link>
          )}
        />
      </section>
      <section aria-labelledby="sev-heading" className="space-y-3">
        <h2 id="sev-heading" className="text-xl font-semibold">Findings by severity</h2>
        <SeverityCounts counts={summary.findingCounts} />
        <p><Link to="/findings">See all findings</Link></p>
      </section>
      <p className="text-sm text-ink-muted">{DISCLAIMER}</p>
    </div>
  );
}
