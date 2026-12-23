import { ScoreMethod } from '@lhs/ui';
import { links } from '../config/links';
import { PageHeading } from '../Layout';
import { demo, summary } from '../data';

export function About() {
  return (
    <div className="max-w-3xl space-y-12">
      <PageHeading eyebrow="How it works" title="How the scanner works" lead="What it checks, how it scores, and what stays on your computer." />

      <section aria-labelledby="checks-heading" className="space-y-3 text-sm leading-relaxed">
        <h2 id="checks-heading" className="text-xl font-semibold">What it checks</h2>
        <p>
          Ten checks in five areas: support dates for runtimes, operating systems, databases and libraries;
          risky settings in the .NET configuration; technology with no direct upgrade path; and delivery risk,
          such as systems with no owner or no automated tests.
        </p>
        <p>
          Product names are matched exactly, through a fixed list of known names. Anything the scanner does
          not recognize is listed as "Not recognized, not scored", never guessed.
        </p>
      </section>

      <ScoreMethod method={demo.method} lifecycleDataDate={summary.lifecycleDataDate} />

      <section aria-labelledby="privacy-heading" className="space-y-3 text-sm leading-relaxed">
        <h2 id="privacy-heading" className="text-xl font-semibold">Privacy</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>This demo makes no network requests after it loads. It uses no analytics and no remote fonts.</li>
          <li>The preview runs on your own computer. Your files are read in memory and never leave it.</li>
          <li>Passwords and keys in a configuration file are recorded as present, and their values are never kept or shown.</li>
          <li>Nothing is sent to Sphere unless you choose to send a saved summary.</li>
        </ul>
        <p><a href={links.privacy} target="_blank" rel="noopener noreferrer">Sphere privacy information<span className="sr-only"> (opens in a new tab)</span></a></p>
      </section>

      <section aria-labelledby="repo-heading" className="space-y-3 text-sm leading-relaxed">
        <h2 id="repo-heading" className="text-xl font-semibold">What is in this repository</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-card bg-surface-2 p-4">
            <h3 className="font-semibold">Included</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>This click-through demo</li>
              <li>Precomputed sample results for a fictional company</li>
              <li>The shared screens and data formats</li>
            </ul>
          </div>
          <div className="rounded-card bg-surface-2 p-4">
            <h3 className="font-semibold">Not included</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>The scanner, its checks and scoring code</li>
              <li>The lifecycle dataset</li>
              <li>The preview app, available on request</li>
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="limits-heading" className="space-y-3 text-sm leading-relaxed">
        <h2 id="limits-heading" className="text-xl font-semibold">Limits</h2>
        <p>
          The result is an automated first look based on the files provided. It is not a security audit, does
          not read source code, and does not connect to your systems.
        </p>
      </section>
    </div>
  );
}
