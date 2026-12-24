import { Link } from 'react-router';
import { PLATFORM_EXPORT, PLATFORM_LABELS, PreviewResultView, RequestCta } from '@lhs/ui';
import { NEXT_STEPS, links } from '../config/links';
import { PageHeading, usePlatform } from '../Layout';
import { categoryPath, platformPath, previewResultFor, sampleFor } from '../data';
import { NotFound } from './NotFound';

export function Preview() {
  const platform = usePlatform();
  if (!platform) return <NotFound />;
  const sample = sampleFor(platform);
  const exportInfo = PLATFORM_EXPORT[platform];
  return (
    <div className="space-y-10">
      <PageHeading
        eyebrow="What the preview shows"
        title="The preview, on your own export"
        lead={`The preview runs in your own environment and shows this screen for your ${PLATFORM_LABELS[platform]}: the score, the four problem areas and the top five findings.`}
      />
      <section aria-labelledby="reads-heading" className="grid gap-4 md:grid-cols-2">
        <div className="rounded-card border border-surface-3 p-5">
          <h2 id="reads-heading" className="font-semibold">It reads one file: {exportInfo.name}</h2>
          <p className="mt-2 text-sm leading-relaxed">{exportInfo.how}</p>
        </div>
        <div className="rounded-card border border-surface-3 p-5">
          <h2 className="font-semibold">Your export stays with you</h2>
          <p className="mt-2 text-sm leading-relaxed">
            The preview is read in memory and makes no network requests. Passwords and keys in the export are noted as
            present, and their values are never kept or shown.
          </p>
        </div>
      </section>
      <div className="rounded-card border border-dashed border-surface-3 p-4 sm:p-6">
        <p className="mb-6 text-sm font-semibold text-ink-muted">Sample result for {sample.company.name}</p>
        <PreviewResultView
          result={previewResultFor(platform)}
          fullReportUrl={links.fullReport(platform)}
          note="In the preview, nothing is sent automatically. You can save a summary and attach it when you contact us."
          renderCategoryLink={(category, children) => (
            <Link to={categoryPath(platform, category)} className="block h-full text-ink no-underline">{children}</Link>
          )}
        />
      </div>
      <RequestCta
        heading="Get the preview"
        text={`Request access and we send you a download link for the preview, ready for a ${PLATFORM_LABELS[platform]} export.`}
        requestAccessUrl={links.requestAccess(platform)}
        nextSteps={NEXT_STEPS}
      />
      <p className="text-sm">
        <Link to={platformPath(platform, 'report')}>See what the full report adds</Link>
      </p>
    </div>
  );
}
