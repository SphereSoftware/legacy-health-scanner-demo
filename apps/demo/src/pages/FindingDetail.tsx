import { Link, useParams } from 'react-router';
import { BusinessEffect, CATEGORY_LABELS, FindingBody, PLATFORM_LABELS, RequestCta, SeverityBadge } from '@lhs/ui';
import { NEXT_STEPS, links } from '../config/links';
import { PageHeading, usePlatform } from '../Layout';
import { categoryPath, findingById, findingPath, findingsFor, platformPath } from '../data';
import { NotFound } from './NotFound';

export function FindingDetail() {
  const platform = usePlatform();
  const { id = '' } = useParams();
  const finding = platform ? findingById(platform, id) : undefined;
  if (!platform || !finding) return <NotFound />;
  const all = findingsFor(platform);
  const index = all.findIndex((f) => f.id === finding.id);
  const prev = all[index - 1];
  const next = all[index + 1];
  return (
    <div className="space-y-10">
      <article className="max-w-3xl space-y-6">
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <span className="tabular-nums text-ink-muted">Finding {index + 1} of {all.length}</span>
          <SeverityBadge severity={finding.severity} />
          <Link to={categoryPath(platform, finding.category)}>{CATEGORY_LABELS[finding.category]}</Link>
          <span className="font-mono text-ink-muted">{finding.checkId}</span>
        </div>
        <PageHeading title={finding.title} />
        <BusinessEffect finding={finding} />
        <FindingBody finding={finding} showEffect={false} />
      </article>

      <RequestCta
        heading={`Find out where your ${PLATFORM_LABELS[platform]} stands`}
        text="Run the preview on your own export to see whether this, and the other checks, apply to you. The full report adds effort estimates and an order of fixes."
        requestAccessUrl={links.requestAccess(platform)}
        fullReportUrl={links.fullReport(platform)}
        nextSteps={NEXT_STEPS}
      />

      <nav aria-label="More findings" className="flex flex-wrap justify-between gap-4 border-t border-surface-3 pt-6 text-sm">
        {prev ? <Link to={findingPath(platform, prev.id)}>← Previous: {prev.title}</Link> : <span />}
        <Link to={platformPath(platform, 'findings')}>All findings</Link>
        {next ? <Link to={findingPath(platform, next.id)}>Next: {next.title} →</Link> : <span />}
      </nav>
    </div>
  );
}
