import { Link } from 'react-router';
import type { Finding, Platform } from '@lhs/contracts';
import { BAND_LABELS, DISCLAIMER, PLATFORM_LABELS, RequestCta, SeverityBadge } from '@lhs/ui';
import { NEXT_STEPS, links } from '../config/links';
import { PageHeading, usePlatform } from '../Layout';
import { findingPath, platformPath, sampleFor } from '../data';
import { NotFound } from './NotFound';

/** The findings a part of the report is about, as links to their pages. */
function FindingLinks({ platform, ids, byId }: { platform: Platform; ids: string[]; byId: Map<string, Finding> }) {
  const findings = ids.flatMap((id) => byId.get(id) ?? []);
  if (findings.length === 0) return null;
  return (
    <details className="text-sm">
      <summary className="cursor-pointer font-semibold text-ink-muted">
        {findings.length === 1 ? 'The finding behind this' : `The ${findings.length} findings behind this`}
      </summary>
      <ul className="mt-2 space-y-1">
        {findings.map((f) => (
          <li key={f.id} className="flex flex-wrap items-center gap-2">
            <SeverityBadge severity={f.severity} />
            <Link to={findingPath(platform, f.id)}>{f.title}</Link>
          </li>
        ))}
      </ul>
    </details>
  );
}

/**
 * The sample full report: what a Sphere engineer would write after a review, in plain words.
 * What to do first, what we don't know, what can wait and what we would leave alone. No time
 * estimates: a real report sets them after the review.
 */
export function Report() {
  const platform = usePlatform();
  if (!platform) return <NotFound />;
  const sample = sampleFor(platform);
  const { findings, summary } = sample.report;
  const { writeup, company } = sample;
  const byId = new Map(findings.map((f) => [f.id, f]));

  return (
    <div className="space-y-10">
      <PageHeading
        eyebrow="Sample full report"
        title={`${company.name}: ${PLATFORM_LABELS[platform]}`}
        lead={`Score ${summary.score} of 100${summary.band ? `, ${BAND_LABELS[summary.band].toLowerCase()}` : ''}. ${findings.length} findings.`}
      />
      <p className="max-w-3xl rounded-card bg-tint p-4 text-sm italic">
        Worked example. Sample data shown. {company.name} is a fictional company, and the people and conversations in
        this report are made up. In a real report, Sphere sets the effort for each item after a review.
      </p>

      <article className="max-w-3xl space-y-10">
        <section aria-labelledby="in-short" className="space-y-3">
          <h2 id="in-short" className="text-2xl font-semibold">In short</h2>
          {writeup.inShort.map((p) => <p key={p} className="text-lg leading-relaxed">{p}</p>)}
        </section>

        {writeup.sections.map((s, i) => (
          <section key={s.title} aria-labelledby={`section-${i + 1}`} className="space-y-3">
            <h2 id={`section-${i + 1}`} className="text-xl font-semibold">{i + 1}. {s.title}</h2>
            {s.paragraphs.map((p) => <p key={p} className="leading-relaxed">{p}</p>)}
            {s.notes.map((n) => (
              <p key={n.label} className="leading-relaxed"><strong>{n.label}:</strong> {n.text}</p>
            ))}
            <FindingLinks platform={platform} ids={s.findingIds} byId={byId} />
          </section>
        ))}

        {writeup.canWait.length > 0 && (
          <section aria-labelledby="can-wait" className="space-y-3">
            <h2 id="can-wait" className="text-xl font-semibold">What can wait</h2>
            <ul className="space-y-4">
              {writeup.canWait.map((item) => (
                <li key={item.title} className="space-y-2">
                  <p className="leading-relaxed"><strong>{item.title}</strong> {item.text}</p>
                  <FindingLinks platform={platform} ids={item.findingIds} byId={byId} />
                </li>
              ))}
            </ul>
          </section>
        )}

        {writeup.leaveAlone.length > 0 && (
          <section aria-labelledby="leave-alone" className="space-y-3">
            <h2 id="leave-alone" className="text-xl font-semibold">What we would leave alone</h2>
            {writeup.leaveAlone.map((p) => <p key={p} className="leading-relaxed">{p}</p>)}
          </section>
        )}

        {writeup.notCovered.length > 0 && (
          <section aria-labelledby="not-covered" className="space-y-3">
            <h2 id="not-covered" className="text-xl font-semibold">What this review did not cover</h2>
            {writeup.notCovered.map((p) => <p key={p} className="leading-relaxed">{p}</p>)}
          </section>
        )}

        <p>
          <Link to={platformPath(platform, 'findings')} className="font-semibold">See all {findings.length} findings from the scan</Link>
        </p>
      </article>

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
