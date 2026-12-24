import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup } from '@testing-library/react';
import { DemoDataSchema, PLATFORMS } from '@lhs/contracts';
import raw from '../src/data/demo-data.json';
import { findingPath, findingsFor, sampleFor } from '../src/data';
import { routes } from '../src/routes';

afterEach(cleanup);

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  render(<RouterProvider router={router} />);
  return router;
}

function first(p: (typeof PLATFORMS)[number]) {
  const f = findingsFor(p)[0];
  if (!f) throw new Error(`no findings for ${p}`);
  return f;
}

const SCREENS: [string, string][] = [
  ['/', 'How outdated and over-customized is your CRM or ERP?'],
  ['/sap', 'How outdated and over-customized is your CRM or ERP?'],
  ['/salesforce/score', 'Health score'],
  ['/dynamics365/categories/security', 'Security'],
  ['/netsuite/findings', 'Findings'],
  [findingPath('salesforce', first('salesforce').id), first('salesforce').title],
  ['/sap/preview', 'The preview, on your own export'],
  ['/dynamics365/report', 'Quillmont Field Services: Dynamics 365'],
  ['/about', 'How the scanner works'],
  ['/privacy', 'Privacy notice'],
];

describe('demo data', () => {
  it('is valid against the contract, with four samples marked as samples', () => {
    const data = DemoDataSchema.parse(raw);
    expect(data.samples.map((s) => s.platform)).toEqual([...PLATFORMS]);
    expect(data.samples.every((s) => s.report.isSample)).toBe(true);
  });
});

describe.each(SCREENS)('screen %s', (path, heading) => {
  it('shows its heading, the "Demo: sample data" label and a Request access link that names the tool', () => {
    renderAt(path);
    expect(screen.getByRole('heading', { level: 1, name: heading })).toBeTruthy();
    expect(screen.getByText('Demo: sample data')).toBeTruthy();
    const cta = within(screen.getByRole('banner')).getByRole('link', { name: /^Request access/ });
    const url = new URL(cta.getAttribute('href') ?? '');
    expect(url.searchParams.get('tool')).toBe('legacy-health-scanner');
    expect(url.searchParams.get('intent')).toBe('access');
    expect(url.searchParams.get('utm_source')).toBe('github');
    expect(url.hash).toBe('#contact-form');
  });
});

describe('home page', () => {
  it('shows the score gauge, the four categories and the top three findings of the chosen platform', () => {
    renderAt('/netsuite');
    const s = sampleFor('netsuite').report.summary;
    expect(screen.getByRole('img', { name: new RegExp(`Health score ${s.score} out of 100`) })).toBeTruthy();
    const cards = screen.getByRole('list', { name: 'Scores by category' });
    expect(within(cards).getAllByRole('listitem')).toHaveLength(4);
    expect(screen.getByRole('heading', { name: `Top 3 of ${findingsFor('netsuite').length} findings` })).toBeTruthy();
    for (const f of findingsFor('netsuite').slice(0, 3)) expect(screen.getByRole('link', { name: f.title })).toBeTruthy();
    expect(screen.getAllByText(/Tidelark Outdoor/).length).toBeGreaterThan(0);
  });

  it('defaults to Salesforce and offers the four platforms', () => {
    renderAt('/');
    const picker = screen.getByRole('navigation', { name: 'Sample platform' });
    expect(within(picker).getAllByRole('link').map((l) => l.getAttribute('href'))).toEqual(['/salesforce', '/dynamics365', '/sap', '/netsuite']);
    expect(within(picker).getByRole('link', { current: 'page' }).getAttribute('href')).toBe('/salesforce');
  });

  it('carries the platform into the request link', () => {
    renderAt('/sap');
    const cta = within(screen.getByRole('banner')).getByRole('link', { name: /^Request access/ });
    expect(new URL(cta.getAttribute('href') ?? '').searchParams.get('platform')).toBe('sap');
  });

  it('switches platform and keeps the kind of page', () => {
    renderAt('/salesforce/report');
    const bar = screen.getByRole('navigation', { name: 'Platform' });
    expect(within(bar).getByRole('link', { name: 'SAP ECC' }).getAttribute('href')).toBe('/sap/report');
  });
});

describe('screens', () => {
  it('shows the score and coverage', () => {
    renderAt('/salesforce/score');
    const score = screen.getByRole('region', { name: 'Health score' });
    expect(within(score).getByText(String(sampleFor('salesforce').report.summary.score))).toBeTruthy();
    expect(within(score).getByText('9 of 9 checks ran')).toBeTruthy();
  });

  it('shows the SAP release and the checks that do not run there', () => {
    renderAt('/sap/score');
    expect(screen.getByText(/SAP ECC 6.0, enhancement package 7/)).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Checks that did not run' })).toBeTruthy();
  });

  it('shows a category with its colored score and findings', () => {
    renderAt('/salesforce/categories/custom-code');
    const region = screen.getByRole('region', { name: 'Category score' });
    expect(region.className).toContain('bg-band-at-risk-tint');
    const count = findingsFor('salesforce').filter((f) => f.category === 'custom-code').length;
    expect(screen.getByRole('heading', { name: `${count} findings` })).toBeTruthy();
  });

  it('ends every finding page with a request block that names the tool, and links to the next finding', () => {
    const [a, b] = findingsFor('dynamics365');
    if (!a || !b) throw new Error('need two findings');
    renderAt(findingPath('dynamics365', a.id));
    const block = screen.getByRole('region', { name: 'Find out where your Dynamics 365 stands' });
    const report = within(block).getByRole('link', { name: /Get the full report/ });
    expect(new URL(report.getAttribute('href') ?? '').searchParams.get('intent')).toBe('report');
    expect(within(block).getByText(/replies to set up a short call/)).toBeTruthy();
    expect(screen.getByRole('link', { name: `Next: ${b.title} →` })).toBeTruthy();
  });

  it('leads a finding page with the business effect', () => {
    const f = first('sap');
    renderAt(findingPath('sap', f.id));
    expect(screen.getByText(f.businessEffect)).toBeTruthy();
  });

  it('limits the preview to five findings and counts the rest', () => {
    renderAt('/salesforce/preview');
    const hidden = findingsFor('salesforce').length - 5;
    expect(screen.getByRole('heading', { name: `${hidden} more findings in the full report` })).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Top 5 findings' })).toBeTruthy();
    expect(screen.getByRole('heading', { name: /Metadata API retrieve/ })).toBeTruthy();
  });

  it('shows the written report for the platform, with no time estimates', () => {
    renderAt('/sap/report');
    const { writeup } = sampleFor('sap');
    expect(screen.getByRole('heading', { name: 'In short' })).toBeTruthy();
    writeup.sections.forEach((s, i) => expect(screen.getByRole('heading', { name: `${i + 1}. ${s.title}` })).toBeTruthy());
    expect(screen.getByRole('heading', { name: 'What can wait' })).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'What we would leave alone' })).toBeTruthy();
    expect(screen.getByText(/Worked example\. Sample data shown\./)).toBeTruthy();
    expect(screen.queryByText(/weeks/)).toBeNull();
    expect(screen.queryByRole('table')).toBeNull();
  });

  it('links each part of the report to the findings behind it', () => {
    renderAt('/salesforce/report');
    expect(screen.getByText('The 3 findings behind this')).toBeTruthy();
    expect(screen.getAllByRole('link', { name: /policies/ }).length).toBeGreaterThan(0);
  });

  it('says on the overview that the sample covers only part of the system', () => {
    renderAt('/salesforce');
    expect(screen.getByText(/covers only part of the system/)).toBeTruthy();
    expect(screen.queryByRole('heading', { name: 'Three steps' })).toBeNull();
  });

  it('shows the scoring method per platform on the about page', () => {
    renderAt('/about?platform=netsuite');
    expect(screen.getByRole('heading', { name: 'How the score works' })).toBeTruthy();
    expect(screen.getByRole('columnheader', { name: 'Reads in NetSuite' })).toBeTruthy();
  });

  it('sends the old addresses to the Salesforce sample', () => {
    const router = renderAt('/score');
    expect(router.state.location.pathname).toBe('/salesforce/score');
  });

  it('shows not found for an unknown platform, finding, category or path', () => {
    for (const path of ['/oracle', '/oracle/score', '/sap/findings/nope', '/sap/categories/nope', '/a/b/c']) {
      const { unmount } = render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />);
      expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeTruthy();
      unmount();
    }
  });
});

describe('findings list', () => {
  const total = findingsFor('salesforce').length;

  it('opens on the top five, with the rest behind "Show all"', async () => {
    const router = renderAt('/salesforce/findings');
    expect(screen.getByText(`Showing the top 5 of ${total} findings`)).toBeTruthy();
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: `Show all ${total} findings` }));
    });
    expect(router.state.location.search).toBe('?all=1');
    expect(screen.getByText(`Showing ${total} of ${total} findings`)).toBeTruthy();
  });

  it('shows every match when filtered, and writes filters to the URL', async () => {
    const router = renderAt('/salesforce/findings');
    await act(async () => {
      fireEvent.change(screen.getByLabelText('Category'), { target: { value: 'unused-fields' } });
    });
    expect(router.state.location.search).toBe('?category=unused-fields');
    const unused = findingsFor('salesforce').filter((f) => f.category === 'unused-fields').length;
    expect(screen.getByText(`Showing ${unused} of ${total} findings`)).toBeTruthy();
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Clear filters' }));
    });
    expect(router.state.location.search).toBe('');
  });

  it('searches the business effect and the affected items', () => {
    renderAt('/salesforce/findings?q=Mainframe_Id__c');
    expect(screen.getByText(`Showing 1 of ${total} findings`)).toBeTruthy();
  });

  it('says so when nothing matches', () => {
    renderAt('/salesforce/findings?q=no-such-thing');
    expect(screen.getByText('No findings match these filters.')).toBeTruthy();
  });
});

describe('branding and privacy', () => {
  it('shows the Sphere logo in the header', () => {
    renderAt('/');
    expect(within(screen.getByRole('banner')).getByRole('img', { name: 'Sphere' })).toBeTruthy();
  });

  it('links the footer to the privacy notice, which links to the company policy', () => {
    renderAt('/');
    const footer = screen.getByRole('contentinfo');
    expect(within(footer).getByRole('link', { name: 'Privacy' }).getAttribute('href')).toBe('/privacy');
    cleanup();
    renderAt('/privacy');
    const policy = screen.getAllByRole('link', { name: /Sphere privacy policy/ })[0];
    expect(policy?.getAttribute('href')).toMatch(/^https:\/\/www\.sphereinc\.com\/privacy\?utm_source=github/);
  });
});
