import { Link } from 'react-router';
import type { Effort, PlannedFinding } from '@lhs/contracts';
import { ButtonLink, DISCLAIMER, EFFORT_LABELS, SeverityBadge } from '@lhs/ui';
import { links } from '../config/links';
import { PageHeading } from '../Layout';
import { findingPath, findings, summary } from '../data';

const WAVES: { wave: 1 | 2 | 3 | 4; title: string; text: string }[] = [
  { wave: 1, title: 'Close exposed gaps', text: 'Quick changes that remove risk visible from outside today.' },
  { wave: 2, title: 'Beat the deadlines', text: 'Support that has just ended or ends soon, and the tests needed to move safely.' },
  { wave: 3, title: 'Modernize', text: 'Move the Order Portal and front ends to supported technology.' },
  { wave: 4, title: 'Replace and retire', text: 'Replace the Visual Basic 6 client and retire what it depends on.' },
];

const byId = new Map(findings.map((f) => [f.id, f]));

function dependencyText(f: PlannedFinding): string | null {
  if (f.dependsOn.length === 0) return null;
  return `After ${f.dependsOn.map((id) => `#${byId.get(id)?.order ?? '?'}`).join(' and ')}`;
}

export function Report() {
  return (
    <div className="space-y-10">
      <PageHeading
        eyebrow="Sample full report"
        title="Every finding, with an order of fixes"
        lead={`All ${findings.length} findings for Harborline Supplies, grouped into four waves of work. Score ${summary.score} of 100.`}
      />
      <p className="rounded-card bg-tint p-4 text-sm">
        <strong>Illustrative estimates.</strong> In a real report, a Sphere engineer sets these after a review.
      </p>
      <section aria-labelledby="effort-heading">
        <h2 id="effort-heading" className="text-sm font-semibold">Effort</h2>
        <ul className="mt-1 flex flex-wrap gap-x-6 gap-y-1 text-sm">
          {(Object.keys(EFFORT_LABELS) as Effort[]).map((e) => <li key={e}><strong>{e}</strong> {EFFORT_LABELS[e].toLowerCase()}</li>)}
        </ul>
      </section>

      {WAVES.map((w) => {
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
                        <Link to={findingPath(f.id)}>{f.title}</Link>
                        {f.affectedSystems.length > 0 && <span className="block text-ink-muted">{f.affectedSystems.join(', ')}</span>}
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

      <section className="rounded-card border border-surface-3 p-6">
        <h2 className="text-xl font-semibold">Get this for your systems</h2>
        <p className="mt-2 text-sm">Start with the preview on your own files, then ask for the full report.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <ButtonLink href={links.requestAccess} external>Request access</ButtonLink>
          <ButtonLink href={links.fullReport} variant="secondary" external>Get the full report</ButtonLink>
        </div>
      </section>
      <p className="text-sm text-ink-muted">{DISCLAIMER}</p>
    </div>
  );
}
