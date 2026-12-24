import { Link, useSearchParams } from 'react-router';
import { CATEGORY_DESCRIPTIONS, CATEGORY_LABELS, PLATFORM_EXPORT, PLATFORM_FULL_NAMES, PlatformPicker, ScoreMethod } from '@lhs/ui';
import { CATEGORIES, PLATFORMS } from '@lhs/contracts';
import { PageHeading } from '../Layout';
import { DEFAULT_PLATFORM, demo, isPlatform } from '../data';

export function About() {
  const [params] = useSearchParams();
  const requested = params.get('platform') ?? '';
  const platform = isPlatform(requested) ? requested : DEFAULT_PLATFORM;
  const factsDate = demo.samples[0]?.report.summary.factsDate ?? '';
  return (
    <div className="max-w-4xl space-y-12">
      <PageHeading eyebrow="How it works" title="How the scanner works" lead="What it reads, what it checks, how it scores, and what stays on your computer." />

      <section aria-labelledby="reads-heading" className="space-y-3 text-sm leading-relaxed">
        <h2 id="reads-heading" className="text-xl font-semibold">What it reads</h2>
        <p>One export from your system, read in memory. The scanner does not connect to your system and needs no password.</p>
        <ul className="grid gap-3 sm:grid-cols-2">
          {PLATFORMS.map((p) => (
            <li key={p} className="rounded-card bg-surface-2 p-4">
              <h3 className="font-semibold">{PLATFORM_FULL_NAMES[p]}: {PLATFORM_EXPORT[p].name}</h3>
              <p className="mt-1">{PLATFORM_EXPORT[p].how}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="checks-heading" className="space-y-3 text-sm leading-relaxed">
        <h2 id="checks-heading" className="text-xl font-semibold">What it checks</h2>
        <p>Nine checks in four areas. Anything the export cannot answer is listed as not checked, never guessed.</p>
        <ul className="grid gap-3 sm:grid-cols-2">
          {CATEGORIES.map((c) => (
            <li key={c} className="rounded-card border border-surface-3 p-4">
              <h3 className="font-semibold">{CATEGORY_LABELS[c]}</h3>
              <p className="mt-1">{CATEGORY_DESCRIPTIONS[c]}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="space-y-4">
        <PlatformPicker
          current={platform}
          label="Show the checks for"
          renderLink={(p, cls, children, current) => (
            <Link to={`/about?platform=${p}`} replace preventScrollReset className={cls} aria-current={current ? 'page' : undefined}>{children}</Link>
          )}
        />
        <ScoreMethod method={demo.method} platform={platform} factsDate={factsDate} />
      </div>

      <section aria-labelledby="privacy-heading" className="space-y-3 text-sm leading-relaxed">
        <h2 id="privacy-heading" className="text-xl font-semibold">Privacy</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>This demo makes no network requests after it loads. It uses no analytics and no remote fonts.</li>
          <li>The preview runs in your own environment. Your export is read in memory and never leaves it.</li>
          <li>Passwords and keys in an export are recorded as present, and their values are never kept or shown.</li>
          <li>Nothing is sent to Sphere unless you choose to send a saved summary.</li>
        </ul>
        <p><Link to="/privacy">Read the full privacy notice</Link></p>
      </section>

      <section aria-labelledby="repo-heading" className="space-y-3 text-sm leading-relaxed">
        <h2 id="repo-heading" className="text-xl font-semibold">What is in this repository</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-card bg-surface-2 p-4">
            <h3 className="font-semibold">Included</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>This click-through demo</li>
              <li>Precomputed sample results for four fictional companies</li>
              <li>The shared screens and data formats</li>
            </ul>
          </div>
          <div className="rounded-card bg-surface-2 p-4">
            <h3 className="font-semibold">Not included</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>The scanner, its checks and scoring code</li>
              <li>The platform facts it checks against</li>
              <li>The preview app, available on request</li>
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="limits-heading" className="space-y-3 text-sm leading-relaxed">
        <h2 id="limits-heading" className="text-xl font-semibold">Limits</h2>
        <p>
          The result is an automated first look based on the export provided. It is not a security audit. A field or
          object the export does not refer to may still be used by an integration or a report outside it, so those
          findings say "needs confirmation".
        </p>
      </section>
    </div>
  );
}
