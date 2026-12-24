import { Link } from 'react-router';
import {
  BAND_MEANING, BusinessEffect, CATEGORY_LABELS, CategoryCards, PLATFORM_KIND, PLATFORM_LABELS, PlatformPicker, RequestCta,
  ScoreGauge, SeverityBadge,
} from '@lhs/ui';
import { NEXT_STEPS, links } from '../config/links';
import { usePageTitle, usePlatform } from '../Layout';
import { categoryPath, findingPath, findingsFor, platformPath, sampleFor } from '../data';
import { NotFound } from './NotFound';

const STEPS = [
  { title: 'Demo', text: 'Click through a sample scan of a fictional company. No setup, no real data.' },
  { title: 'Preview', text: 'Request access, then run the preview in your own environment on one export from your system. The export never leaves your computer.' },
  { title: 'Full report', text: 'Every finding, with effort estimates and a recommended order of fixes, set by a Sphere engineer. Free of charge.' },
];

export function Overview() {
  const platform = usePlatform();
  usePageTitle(platform ? `${PLATFORM_LABELS[platform]} sample` : 'Overview');
  if (!platform) return <NotFound />;
  const sample = sampleFor(platform);
  const { summary } = sample.report;
  const findings = findingsFor(platform);
  const top = findings.slice(0, 3);

  return (
    <div className="space-y-12">
      <section className="max-w-4xl">
        <p className="font-accent text-lg italic text-ink-muted">Free health check for CRM and ERP systems</p>
        <h1 tabIndex={-1} className="mt-1 text-4xl font-semibold tracking-tight outline-none sm:text-5xl">
          How outdated and over-customized is your CRM or ERP?
        </h1>
        <p className="mt-4 text-lg text-ink-muted">
          The Legacy Health Scanner reads one export from Salesforce, Dynamics 365, SAP or NetSuite. It gives a health
          score, four problem areas and the findings to fix first.
        </p>
      </section>

      <section aria-labelledby="sample-heading" className="space-y-4">
        <h2 id="sample-heading" className="text-sm font-semibold uppercase tracking-wide text-ink-muted">See a sample scan for your platform</h2>
        <PlatformPicker
          current={platform}
          label="Sample platform"
          renderLink={(p, cls, children, current) => (
            <Link to={platformPath(p)} className={cls} aria-current={current ? 'page' : undefined}>{children}</Link>
          )}
        />

        <div className="rounded-card border border-surface-3 bg-surface shadow-sm">
          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[minmax(0,20rem)_1fr]">
            <div className="flex flex-col items-center gap-3 text-center">
              <p className="text-sm text-ink-muted">
                <strong className="text-ink">{sample.company.name}</strong> · {PLATFORM_LABELS[platform]} {PLATFORM_KIND[platform]}
              </p>
              {summary.score !== null && summary.band && (
                <>
                  <ScoreGauge score={summary.score} band={summary.band} />
                  <p className="text-sm font-semibold">{BAND_MEANING[summary.band]}</p>
                </>
              )}
              <Link to={platformPath(platform, 'score')} className="text-sm font-semibold">How this score is built</Link>
            </div>
            <div className="space-y-4">
              <p className="text-sm text-ink-muted">{sample.company.about} <span className="whitespace-nowrap">(Fictional company.)</span></p>
              <CategoryCards
                layout="grid"
                categories={summary.categories}
                renderLink={(category, children) => (
                  <Link to={categoryPath(platform, category)} className="block h-full text-ink no-underline hover:[&>div]:shadow-md" aria-label={`${CATEGORY_LABELS[category]}: see findings`}>
                    {children}
                  </Link>
                )}
              />
            </div>
          </div>

          <div className="border-t border-surface-3 p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="text-xl font-semibold">Top 3 of {findings.length} findings</h3>
              <Link to={platformPath(platform, 'findings')} className="text-sm font-semibold">See all {findings.length} findings</Link>
            </div>
            <ol className="mt-4 grid gap-4 lg:grid-cols-3">
              {top.map((f, i) => (
                <li key={f.id} className="flex flex-col gap-3 rounded-card border border-surface-3 p-4">
                  <span className="flex items-center gap-2 text-sm text-ink-muted">
                    <span className="tabular-nums">{i + 1}.</span>
                    <SeverityBadge severity={f.severity} />
                    <span>{CATEGORY_LABELS[f.category]}</span>
                  </span>
                  <Link to={findingPath(platform, f.id)} className="font-semibold">{f.title}</Link>
                  <BusinessEffect finding={f} compact />
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <RequestCta
        heading={`Run it on your own ${PLATFORM_LABELS[platform]}`}
        text="The preview reads one export in your own environment and shows your score and top five findings. Nothing leaves your computer."
        requestAccessUrl={links.requestAccess(platform)}
        nextSteps={NEXT_STEPS}
      />

      <section aria-labelledby="steps-heading">
        <h2 id="steps-heading" className="text-xl font-semibold">Three steps</h2>
        <ol className="mt-4 grid gap-4 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className={`rounded-card border p-5 ${i === 0 ? 'border-brand-strong bg-tint' : 'border-surface-3 bg-surface'}`}>
              <p className="text-sm text-ink-muted">Step {i + 1}{i === 0 ? ' · You are here' : ''}</p>
              <h3 className="mt-1 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
