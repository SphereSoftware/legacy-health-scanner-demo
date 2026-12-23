import { Link } from 'react-router';
import { ButtonLink } from '@lhs/ui';
import { links } from '../config/links';
import { usePageTitle } from '../Layout';
import { summary } from '../data';

const STEPS = [
  { title: 'Demo', text: 'Click through a sample scan of a fictional company. No setup, no real data.', here: true },
  { title: 'Preview', text: 'Request access, then run the preview on your own computer with two files from your systems: an inventory and a .NET configuration. Your files stay on your computer.', here: false },
  { title: 'Full report', text: 'Every finding, with effort estimates and an order of fixes, set by a Sphere engineer.', here: false },
];

export function Overview() {
  usePageTitle('Overview');
  return (
    <div className="space-y-14">
      <section className="max-w-3xl">
        <p className="font-accent text-lg italic text-ink-muted">A sample scan of Harborline Supplies</p>
        <h1 tabIndex={-1} className="mt-1 text-4xl font-semibold tracking-tight outline-none sm:text-5xl">
          See how outdated a system is, and what to fix first.
        </h1>
        <p className="mt-4 text-lg text-ink-muted">
          The Legacy Health Scanner reads a system inventory and a .NET configuration file, runs ten checks,
          and gives one health score with a ranked list of findings. This demo shows a scan of a made-up
          company with {summary.systemCount} systems.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/score" className="inline-flex items-center justify-center rounded-pill bg-brand-strong px-5 py-2.5 text-sm font-semibold text-white no-underline hover:bg-brand-deep">
            Explore the sample scan
          </Link>
          <ButtonLink href={links.requestAccess} variant="secondary" external>Request access to the preview</ButtonLink>
        </div>
      </section>

      <section aria-labelledby="steps-heading">
        <h2 id="steps-heading" className="text-xl font-semibold">Three steps</h2>
        <ol className="mt-4 grid gap-4 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className={`rounded-card border p-5 ${s.here ? 'border-brand-strong bg-tint' : 'border-surface-3 bg-surface'}`}>
              <p className="text-sm text-ink-muted">Step {i + 1}{s.here ? ' · You are here' : ''}</p>
              <h3 className="mt-1 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
