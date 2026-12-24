import type { ReactNode } from 'react';
import { ButtonLink } from './Chrome';

export interface RequestCtaProps {
  heading: string;
  text: string;
  requestAccessUrl: string;
  fullReportUrl?: string;
  /** What happens after the form: who replies, and when. */
  nextSteps: string[];
  children?: ReactNode;
}

/** The way to a person at Sphere, with what happens after the form said plainly. */
export function RequestCta({ heading, text, requestAccessUrl, fullReportUrl, nextSteps, children }: RequestCtaProps) {
  return (
    <section aria-label={heading} className="rounded-card bg-ink p-6 text-white sm:p-8">
      <h2 className="text-2xl font-semibold tracking-tight">{heading}</h2>
      <p className="mt-2 max-w-2xl text-white/85">{text}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <a
          href={requestAccessUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-pill bg-white px-5 py-2.5 text-sm font-semibold text-ink no-underline hover:bg-tint"
        >
          Request access<span className="sr-only"> (opens in a new tab)</span>
        </a>
        {fullReportUrl && (
          <a
            href={fullReportUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-pill border border-white px-5 py-2.5 text-sm font-semibold text-white no-underline hover:bg-white/10"
          >
            Get the full report<span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
        {children}
      </div>
      <ol className="mt-6 grid gap-3 text-sm text-white/85 sm:grid-cols-3">
        {nextSteps.map((s, i) => (
          <li key={i} className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/15 text-xs font-semibold text-white">{i + 1}</span>
            <span>{s}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

export { ButtonLink };
