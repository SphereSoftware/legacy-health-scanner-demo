import { Link, useParams } from 'react-router';
import { BAND_STYLE, CATEGORY_DESCRIPTIONS, CATEGORY_LABELS, FindingCard, MINOR_ISSUES_NOTE, PLATFORM_LABELS, bandOf, categoryBandLabel } from '@lhs/ui';
import { PageHeading, usePlatform } from '../Layout';
import { demo, findingPath, findingsFor, isCategory, platformPath, sampleFor } from '../data';
import { NotFound } from './NotFound';

export function Category() {
  const platform = usePlatform();
  const { id } = useParams();
  if (!platform || !isCategory(id)) return <NotFound />;
  const sample = sampleFor(platform);
  const score = sample.report.summary.categories.find((c) => c.category === id);
  const list = findingsFor(platform).filter((f) => f.category === id);
  const checks = demo.method.checks.filter((c) => c.category === id);
  const band = score?.score == null ? null : bandOf(score.score);
  const style = band ? BAND_STYLE[band] : null;
  return (
    <div className="space-y-8">
      <PageHeading eyebrow={`${sample.company.name} on ${PLATFORM_LABELS[platform]}`} title={CATEGORY_LABELS[id]} lead={CATEGORY_DESCRIPTIONS[id]} />
      <section aria-label="Category score" className={`flex flex-wrap items-end gap-8 rounded-card border border-t-[6px] p-6 ${style ? `${style.tint} ${style.border}` : 'border-surface-3'}`}>
        <p>
          <span className="block text-sm text-ink-muted">Score</span>
          {score?.score == null || !band || !style ? (
            <span className="text-4xl font-semibold text-ink-muted">Not checked</span>
          ) : (
            <span className="flex items-baseline gap-2">
              <span className={`text-5xl font-semibold tabular-nums ${style.ink}`}>{score.score}</span>
              <span className={`font-semibold ${style.ink}`}>{categoryBandLabel(band, score.findingCount)}</span>
            </span>
          )}
          {band === 'healthy' && (score?.findingCount ?? 0) > 0 && <span className="mt-2 block max-w-sm text-sm">{MINOR_ISSUES_NOTE}</span>}
        </p>
        <div className="text-sm">
          <p className="text-ink-muted">Checks in this category</p>
          <ul className="mt-1">
            {checks.map((c) => (
              <li key={c.checkId}>
                <span className="font-mono text-ink-muted">{c.checkId}</span> {c.name}
                {!c.reads[platform] && <span className="text-ink-muted"> (does not run for {PLATFORM_LABELS[platform]})</span>}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section aria-labelledby="list-heading" className="space-y-3">
        <h2 id="list-heading" className="text-xl font-semibold">{list.length} {list.length === 1 ? 'finding' : 'findings'}</h2>
        <ol className="space-y-3">
          {list.map((f) => (
            <li key={f.id}>
              <FindingCard finding={f} detailLink={<Link to={findingPath(platform, f.id)}>Open this finding</Link>} />
            </li>
          ))}
        </ol>
      </section>
      <p><Link to={platformPath(platform, 'score')}>Back to the health score</Link></p>
    </div>
  );
}
