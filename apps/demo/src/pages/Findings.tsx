import { useId } from 'react';
import type { Category, Severity } from '@lhs/contracts';
import { CATEGORIES, SEVERITIES } from '@lhs/contracts';
import { Link, useSearchParams } from 'react-router';
import { BusinessEffect, CATEGORY_LABELS, PLATFORM_LABELS, SEVERITY_LABELS, SeverityBadge, affectedText } from '@lhs/ui';
import { PageHeading, usePlatform } from '../Layout';
import { findingPath, findingsFor, sampleFor } from '../data';
import { NotFound } from './NotFound';

const FILTERS = ['severity', 'category', 'q'] as const;
export const TOP_COUNT = 5;

/**
 * The findings, opening on the top five with the rest behind "Show all". Filters and the
 * "all" choice live in the URL so a view can be shared.
 */
export function Findings() {
  const platform = usePlatform();
  const [params, setParams] = useSearchParams();
  const ids = useId();
  if (!platform) return <NotFound />;
  const findings = findingsFor(platform);
  const sample = sampleFor(platform);
  const severity = params.get('severity') ?? '';
  const category = params.get('category') ?? '';
  const q = params.get('q') ?? '';

  const set = (key: (typeof FILTERS)[number] | 'all', value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const needle = q.trim().toLowerCase();
  const matching = findings.filter((f) =>
    (!severity || f.severity === severity) &&
    (!category || f.category === category) &&
    (!needle || [f.title, f.businessEffect, f.whyItMatters, f.nextStep, ...f.affected, ...f.evidence.map((e) => e.detail)]
      .some((t) => t.toLowerCase().includes(needle))));

  const filtered = FILTERS.some((k) => params.get(k));
  const showAll = filtered || params.get('all') === '1';
  const shown = showAll ? matching : matching.slice(0, TOP_COUNT);
  const field = 'mt-1 w-full rounded-card border border-surface-3 bg-surface px-3 py-2 text-sm';

  return (
    <div className="space-y-6">
      <PageHeading
        eyebrow={`${sample.company.name} on ${PLATFORM_LABELS[platform]}`}
        title="Findings"
        lead={`${findings.length} findings, most important first. Each one starts with what it means for the business.`}
      />
      <form role="search" aria-label="Filter findings" className="grid gap-3 rounded-card bg-surface-2 p-4 sm:grid-cols-3" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor={`${ids}-severity`} className="text-sm font-semibold">Severity
          <select id={`${ids}-severity`} className={field} value={severity} onChange={(e) => set('severity', e.target.value)}>
            <option value="">All severities</option>
            {SEVERITIES.map((s: Severity) => <option key={s} value={s}>{SEVERITY_LABELS[s]}</option>)}
          </select>
        </label>
        <label htmlFor={`${ids}-category`} className="text-sm font-semibold">Category
          <select id={`${ids}-category`} className={field} value={category} onChange={(e) => set('category', e.target.value)}>
            <option value="">All categories</option>
            {CATEGORIES.map((c: Category) => <option key={c} value={c}>{CATEGORY_LABELS[c]}</option>)}
          </select>
        </label>
        <label htmlFor={`${ids}-q`} className="text-sm font-semibold">Search
          <input id={`${ids}-q`} type="search" className={field} value={q} placeholder="For example, password" onChange={(e) => set('q', e.target.value)} />
        </label>
      </form>

      <div className="flex flex-wrap items-center gap-4">
        <p role="status" className="text-sm text-ink-muted">
          {showAll ? `Showing ${shown.length} of ${findings.length} findings` : `Showing the top ${shown.length} of ${findings.length} findings`}
        </p>
        {filtered && (
          <button type="button" className="text-sm font-semibold text-brand-strong underline" onClick={() => setParams(new URLSearchParams(), { replace: true })}>
            Clear filters
          </button>
        )}
      </div>

      {shown.length === 0 ? (
        <p>No findings match these filters.</p>
      ) : (
        <ol className="space-y-3">
          {shown.map((f, i) => (
            <li key={f.id} className="flex flex-col gap-3 rounded-card border border-surface-3 p-4 sm:flex-row sm:gap-5">
              <span className="flex items-start gap-3 sm:w-36 sm:flex-col sm:gap-2">
                {!filtered && <span className="text-sm tabular-nums text-ink-muted">{i + 1}.</span>}
                <SeverityBadge severity={f.severity} />
              </span>
              <span className="flex-1 space-y-1.5">
                <Link to={findingPath(platform, f.id)} className="block font-semibold">{f.title}</Link>
                <BusinessEffect finding={f} compact />
                <span className="block text-sm text-ink-muted">{CATEGORY_LABELS[f.category]} · {affectedText(f)}</span>
              </span>
            </li>
          ))}
        </ol>
      )}

      {!showAll && matching.length > TOP_COUNT && (
        <button
          type="button"
          onClick={() => set('all', '1')}
          className="w-full rounded-card border border-dashed border-brand-strong px-4 py-3 text-sm font-semibold text-brand-strong hover:bg-tint"
        >
          Show all {findings.length} findings
        </button>
      )}
    </div>
  );
}
