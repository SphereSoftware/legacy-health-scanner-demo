import { Link, useParams } from 'react-router';
import { CATEGORY_DESCRIPTIONS, CATEGORY_LABELS, FindingCard } from '@lhs/ui';
import { PageHeading } from '../Layout';
import { demo, findingPath, findings, isCategory, summary } from '../data';
import { NotFound } from './NotFound';

export function Category() {
  const { id } = useParams();
  if (!isCategory(id)) return <NotFound />;
  const score = summary.categories.find((c) => c.category === id);
  const list = findings.filter((f) => f.category === id);
  const checks = demo.method.checks.filter((c) => c.category === id);
  return (
    <div className="space-y-8">
      <PageHeading eyebrow="Problem category" title={CATEGORY_LABELS[id]} lead={CATEGORY_DESCRIPTIONS[id]} />
      <section aria-label="Category score" className="flex flex-wrap items-end gap-8 rounded-card border border-surface-3 p-6">
        <p>
          <span className="block text-sm text-ink-muted">Score</span>
          <span className="text-5xl font-semibold tabular-nums">{score?.score ?? 'Not checked'}</span>
        </p>
        <div className="text-sm">
          <p className="text-ink-muted">Checks in this category</p>
          <ul className="mt-1">
            {checks.map((c) => <li key={c.checkId}><span className="font-mono text-ink-muted">{c.checkId}</span> {c.name}</li>)}
          </ul>
        </div>
      </section>
      <section aria-labelledby="list-heading" className="space-y-3">
        <h2 id="list-heading" className="text-xl font-semibold">{list.length} {list.length === 1 ? 'finding' : 'findings'}</h2>
        <ol className="space-y-3">
          {list.map((f) => (
            <li key={f.id}>
              <FindingCard finding={f} detailLink={<Link to={findingPath(f.id)}>View details</Link>} />
            </li>
          ))}
        </ol>
      </section>
      <p><Link to="/score">Back to the health score</Link></p>
    </div>
  );
}
