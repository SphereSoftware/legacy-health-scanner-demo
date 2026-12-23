/**
 * Privacy notice for the Legacy Health Scanner demo and preview. It states only what the code
 * does; anything about Sphere as a company is left to Sphere's own privacy policy.
 */
export const PRIVACY_NOTICE_UPDATED = '23 December 2026';
export const PRIVACY_CONTACT = 'info@sphereinc.com';

export function PrivacyNotice({ companyPolicyUrl }: { companyPolicyUrl: string }) {
  return (
    <div className="max-w-3xl space-y-8 text-sm leading-relaxed">
      <p className="text-base">
        Legacy Health Scanner is built so that your system details stay with you. This notice covers the
        public demo and the preview you run on your own computer. Last updated {PRIVACY_NOTICE_UPDATED}.
      </p>

      <section aria-labelledby="privacy-short" className="space-y-2">
        <h2 id="privacy-short" className="text-xl font-semibold">In short</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Neither the demo nor the preview collects personal data.</li>
          <li>No cookies, no analytics, no tracking, no advertising and no remote fonts.</li>
          <li>The files you scan never leave your computer.</li>
          <li>Nothing is sent to Sphere unless you choose to contact us.</li>
        </ul>
      </section>

      <section aria-labelledby="privacy-demo" className="space-y-2">
        <h2 id="privacy-demo" className="text-xl font-semibold">The demo</h2>
        <p>
          The demo is a static website with sample data about a fictional company. After the page loads, it
          makes no further network requests, and it stores nothing in your browser.
        </p>
        <p>
          When the demo is hosted on GitHub Pages, GitHub serves the files and may record technical data,
          such as your IP address, in its server logs, as described in the GitHub privacy statement. Sphere
          does not receive these logs.
        </p>
      </section>

      <section aria-labelledby="privacy-preview" className="space-y-2">
        <h2 id="privacy-preview" className="text-xl font-semibold">The preview</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>It runs entirely on your computer and makes no network requests. It works without an internet connection.</li>
          <li>The files you choose are read in memory only. They are never written to disk, logged or sent anywhere, and they are gone when the scan ends.</li>
          <li>Passwords and keys in a configuration file are recorded as present, with their location. Their values are never kept, shown or logged.</li>
          <li>Its log lists only the request method, route, status and duration. It never contains file names, file content or results.</li>
          <li>"Save summary" saves the result as a file on your computer. What you do with that file is up to you.</li>
        </ul>
      </section>

      <section aria-labelledby="privacy-links" className="space-y-2">
        <h2 id="privacy-links" className="text-xl font-semibold">Links to Sphere</h2>
        <p>
          Links to the Sphere website open only when you click them. They carry fixed campaign tags (for
          example <code>utm_source=github</code>) so Sphere can see which product a visit came from. They never
          include your score, system names or anything from your files.
        </p>
        <p>
          Once you are on the Sphere website, or if you contact Sphere, the{' '}
          <a href={companyPolicyUrl} target="_blank" rel="noopener noreferrer">
            Sphere privacy policy<span className="sr-only"> (opens in a new tab)</span>
          </a>{' '}
          applies.
        </p>
      </section>

      <section aria-labelledby="privacy-contact" className="space-y-2">
        <h2 id="privacy-contact" className="text-xl font-semibold">Questions</h2>
        <p>
          Email <a href={`mailto:${PRIVACY_CONTACT}`}>{PRIVACY_CONTACT}</a> and mention "Legacy Health Scanner".
        </p>
      </section>
    </div>
  );
}
