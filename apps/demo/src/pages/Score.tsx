import { Link } from 'react-router';
import { CategoryCards, DISCLAIMER, PLATFORM_LABELS, ResultNotes, ScoreSummary, SeverityCounts } from '@lhs/ui';
import { PageHeading, usePlatform } from '../Layout';
import { categoryPath, platformPath, sampleFor } from '../data';
import { NotFound } from './NotFound';

export function Score() {
  const platform = usePlatform();
  if (!platform) return <NotFound />;
  const sample = sampleFor(platform);
  const { summary } = sample.report;
  return (
    <div className="space-y-8">
      <PageHeading eyebrow={`${sample.company.name} on ${PLATFORM_LABELS[platform]}`} title="Health score" lead="One number for the whole system, with the four problem areas behind it." />
      <ScoreSummary summary={summary} />
      <section aria-labelledby="cat-heading" className="space-y-3">
        <h2 id="cat-heading" className="text-xl font-semibold">Problem categories</h2>
        <CategoryCards
          categories={summary.categories}
          renderLink={(category, children) => (
            <Link to={categoryPath(platform, category)} className="block h-full text-ink no-underline hover:[&>div]:shadow-md">{children}</Link>
          )}
        />
      </section>
      <section aria-labelledby="sev-heading" className="space-y-3">
        <h2 id="sev-heading" className="text-xl font-semibold">Findings by severity</h2>
        <SeverityCounts counts={summary.findingCounts} />
        <p><Link to={platformPath(platform, 'findings')}>See the findings, most important first</Link></p>
      </section>
      <ResultNotes summary={summary} />
      <p className="text-sm text-ink-muted">{DISCLAIMER}</p>
    </div>
  );
}
