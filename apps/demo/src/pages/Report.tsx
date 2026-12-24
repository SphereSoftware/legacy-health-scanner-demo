import { Link } from 'react-router';
import type { Effort, PlannedFinding } from '@lhs/contracts';
import { DISCLAIMER, EFFORT_LABELS, PLATFORM_LABELS, RequestCta, SeverityBadge, affectedText } from '@lhs/ui';
import { NEXT_STEPS, links } from '../config/links';
import { PageHeading, usePlatform } from '../Layout';
import { findingPath, sampleFor } from '../data';
import { NotFound } from './NotFound';

export function Report() {
  const platform = usePlatform();
  if (!platform) return <NotFound />;
  const sample = sampleFor(platform);
  const { findings, summary } = sample.report;
  const byId = new Map(findings.map((f) => [f.id, f]));
  const dependencyText = (f: PlannedFinding): string | null =>
    f.dependsOn.length === 0 ? null : `After ${f.dependsOn.map((id) => `#${byId.get(id)?.order ?? '?'}`).join(' and ')}`;

  return (
    <div className="space-y-10">
      <PageHeading
        eyebrow="Sample full report"
        title="Every finding, with an order of fixes"
        lead={`All ${findings.length} findings for ${sample.company.name} on ${PLATFORM_LABELS[platform]}, in four waves of work. Score ${summary.score} of 100.`}
      />
      <p className="rounded-card bg-tint p-4 text-sm">
        <strong>Illustrative estimates.</strong> In a real report, a Sphere engineer sets these after a review with your team.
      </p>
      <section aria-labelledby="effort-heading">
        <h2 id="effort-heading" className="text-sm font-semibold">Effort</h2>
        <ul className="mt-1 flex flex-wrap gap-x-6 gap-y-1 text-sm">
          {(Object.keys(EFFORT_LABELS) as Effort[]).map((e) => <li key={e}><strong>{e}</strong> {EFFORT_LABELS[e].toLowerCase()}</li>)}
        </ul>
      </section>

      {sample.waves.map((w) => {
        const items = findings.filter((f) => f.wave === w.wave).sort((a, b) => a.order - b.order);
        return (
          <section key={w.wave} aria-labelledby={`wave-${w.wave}`} className="space-y-3">
            <h2 id={`wave-${w.wave}`} className="text-xl font-semibold">{w.wave}. {w.title}</h2>
            <p className="text-sm text-ink-muted">{w.text}</p>
            <div className="overflow-x-auto rounded-card border border-surface-3">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <caption className="sr-only">Wave {w.wave}: {w.title}</caption>
                <thead className="bg-surface-2 text-ink-muted">
                  <tr>
                    <th scope="col" className="w-12 px-3 py-2 font-semibold">#</th>
                    <th scope="col" className="px-3 py-2 font-semibold">Finding</th>
                    <th scope="col" className="w-28 px-3 py-2 font-semibold">Severity</th>
                    <th scope="col" className="w-20 px-3 py-2 font-semibold">Effort</th>
                    <th scope="col" className="w-36 px-3 py-2 font-semibold">Order</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((f) => (
                    <tr key={f.id} className="border-t border-surface-3 align-top">
                      <td className="px-3 py-2 tabular-nums text-ink-muted">{f.order}</td>
                      <td className="px-3 py-2">
                        <Link to={findingPath(platform, f.id)}>{f.title}</Link>
                        <span className="block text-ink-muted">{affectedText(f)}</span>
                      </td>
                      <td className="px-3 py-2"><SeverityBadge severity={f.severity} /></td>
                      <td className="px-3 py-2"><abbr title={EFFORT_LABELS[f.effort]} className="font-semibold no-underline">{f.effort}</abbr></td>
                      <td className="px-3 py-2 text-ink-muted">{dependencyText(f) ?? 'Any time'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        );
      })}

      <RequestCta
        heading={`Get this for your ${PLATFORM_LABELS[platform]}`}
        text="Start with the preview on your own export, then ask for the full report."
        requestAccessUrl={links.requestAccess(platform)}
        fullReportUrl={links.fullReport(platform)}
        nextSteps={NEXT_STEPS}
      />
      <p className="text-sm text-ink-muted">{DISCLAIMER}</p>
    </div>
  );
}
