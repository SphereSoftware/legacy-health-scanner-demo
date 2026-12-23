import { Link } from 'react-router';
import { PreviewResultView } from '@lhs/ui';
import { links } from '../config/links';
import { PageHeading } from '../Layout';
import { previewResult } from '../data';

export function Preview() {
  return (
    <div className="space-y-10">
      <PageHeading
        eyebrow="What the preview shows"
        title="The preview, on your own files"
        lead="The preview runs on your computer and shows this screen for your systems: the score, the five categories and the top five findings."
      />
      <section aria-labelledby="reads-heading" className="grid gap-4 md:grid-cols-2">
        <h2 id="reads-heading" className="sr-only">Files the preview reads</h2>
        <div className="rounded-card border border-surface-3 p-5">
          <h3 className="font-semibold">System inventory (.csv or .json)</h3>
          <p className="mt-2 text-sm leading-relaxed">
            One row per component: system, component, product and version. Optional columns for criticality,
            internet exposure, owner, last release and automated tests. Any technology.
          </p>
        </div>
        <div className="rounded-card border border-surface-3 p-5">
          <h3 className="font-semibold">.NET configuration (web.config or App.config)</h3>
          <p className="mt-2 text-sm leading-relaxed">
            Only the settings the checks need are read. Passwords and keys are noted as present, and their
            values are never kept or shown.
          </p>
        </div>
        <p className="text-sm text-ink-muted md:col-span-2">
          Either file is enough to start; with both, all ten checks run. Your files stay on your computer:
          the preview makes no network requests.
        </p>
      </section>
      <div className="rounded-card border border-dashed border-surface-3 p-4 sm:p-6">
        <p className="mb-6 text-sm font-semibold text-ink-muted">Sample result for Harborline Supplies</p>
        <PreviewResultView
          result={previewResult}
          fullReportUrl={links.fullReport}
          note="In the preview, nothing is sent automatically. You can save a summary and attach it when you contact us."
          renderCategoryLink={(category, children) => (
            <Link to={`/categories/${category}`} className="block h-full text-ink no-underline">{children}</Link>
          )}
        />
      </div>
      <p className="text-sm">
        <Link to="/report">See what the full report adds</Link>
      </p>
    </div>
  );
}
