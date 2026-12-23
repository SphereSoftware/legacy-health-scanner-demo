import { useId } from 'react';
import type { Category, Severity } from '@lhs/contracts';
import { CATEGORIES, SEVERITIES } from '@lhs/contracts';
import { Link, useSearchParams } from 'react-router';
import { CATEGORY_LABELS, SEVERITY_LABELS, SeverityBadge } from '@lhs/ui';
import { PageHeading } from '../Layout';
import { findingPath, findings, systems } from '../data';

const FILTERS = ['severity', 'category', 'system', 'q'] as const;

/** All findings, with filters that live in the URL so a filtered view can be shared. */
export function Findings() {
  const [params, setParams] = useSearchParams();
  const ids = useId();
  const severity = params.get('severity') ?? '';
  const category = params.get('category') ?? '';
  const system = params.get('system') ?? '';
  const q = params.get('q') ?? '';

  const set = (key: (typeof FILTERS)[number], value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const needle = q.trim().toLowerCase();
  const shown = findings.filter((f) =>
    (!severity || f.severity === severity) &&
    (!category || f.category === category) &&
    (!system || f.affectedSystems.includes(system)) &&
    (!needle || [f.title, f.whyItMatters, f.nextStep, ...f.affectedSystems, ...f.evidence.map((e) => e.detail)]
      .some((t) => t.toLowerCase().includes(needle))));

  const filtered = FILTERS.some((k) => params.get(k));
  const field = 'mt-1 w-full rounded-card border border-surface-3 bg-surface px-3 py-2 text-sm';

  return (
    <div className="space-y-6">
      <PageHeading eyebrow="Harborline Supplies" title="Findings" lead={`All ${findings.length} findings, most important first.`} />
      <form role="search" aria-label="Filter findings" className="grid gap-3 rounded-card bg-surface-2 p-4 sm:grid-cols-2 lg:grid-cols-4" onSubmit={(e) => e.preventDefault()}>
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
        <label htmlFor={`${ids}-system`} className="text-sm font-semibold">System
          <select id={`${ids}-system`} className={field} value={system} onChange={(e) => set('system', e.target.value)}>
            <option value="">All systems</option>
            {systems.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </label>
        <label htmlFor={`${ids}-q`} className="text-sm font-semibold">Search
          <input id={`${ids}-q`} type="search" className={field} value={q} placeholder="For example, SQL Server" onChange={(e) => set('q', e.target.value)} />
        </label>
      </form>

      <div className="flex flex-wrap items-center gap-4">
        <p role="status" className="text-sm text-ink-muted">Showing {shown.length} of {findings.length} findings</p>
        {filtered && (
          <button type="button" className="text-sm font-semibold text-brand-strong underline" onClick={() => setParams(new URLSearchParams(), { replace: true })}>
            Clear filters
          </button>
        )}
      </div>

      {shown.length === 0 ? (
        <p>No findings match these filters.</p>
      ) : (
        <ol className="divide-y divide-surface-3 rounded-card border border-surface-3">
          {shown.map((f) => (
            <li key={f.id} className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:gap-4">
              <span className="sm:w-28"><SeverityBadge severity={f.severity} /></span>
              <span className="flex-1">
                <Link to={findingPath(f.id)} className="font-semibold">{f.title}</Link>
                <span className="block text-sm text-ink-muted">
                  {CATEGORY_LABELS[f.category]}
                  {f.affectedSystems.length > 0 ? ` · ${f.affectedSystems.join(', ')}` : ' · Configuration file'}
                </span>
              </span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
