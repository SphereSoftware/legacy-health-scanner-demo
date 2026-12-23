import { Link, useParams } from 'react-router';
import { CATEGORY_LABELS, FindingBody, SeverityBadge } from '@lhs/ui';
import { PageHeading } from '../Layout';
import { findingById } from '../data';
import { NotFound } from './NotFound';

export function FindingDetail() {
  const { id = '' } = useParams();
  const finding = findingById(id);
  if (!finding) return <NotFound />;
  return (
    <article className="max-w-3xl space-y-6">
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <SeverityBadge severity={finding.severity} />
        <Link to={`/categories/${finding.category}`}>{CATEGORY_LABELS[finding.category]}</Link>
        <span className="font-mono text-ink-muted">{finding.checkId}</span>
      </div>
      <PageHeading title={finding.title} />
      <FindingBody finding={finding} />
      <p><Link to="/findings">Back to all findings</Link></p>
    </article>
  );
}
