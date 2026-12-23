import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it } from 'vitest';
import { DemoDataSchema } from '@lhs/contracts';
import raw from '../src/data/demo-data.json';
import { findingPath, findings } from '../src/data';
import { routes } from '../src/routes';

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  render(<RouterProvider router={router} />);
  return router;
}

const SCREENS: [string, string][] = [
  ['/', 'See how outdated a system is, and what to fix first.'],
  ['/score', 'Health score'],
  ['/categories/security', 'Security'],
  ['/findings', 'Findings'],
  [findingPath('R2:windows-server:2012-r2'), 'Windows Server 2012 R2 is out of support'],
  ['/preview', 'The preview, on your own files'],
  ['/report', 'Every finding, with an order of fixes'],
  ['/about', 'How the scanner works'],
  ['/privacy', 'Privacy notice'],
];

describe('demo data', () => {
  it('is valid against the contract and marked as a sample', () => {
    const data = DemoDataSchema.parse(raw);
    expect(data.report.isSample).toBe(true);
    expect(data.report.findings).toHaveLength(23);
  });
});

describe.each(SCREENS)('screen %s', (path, heading) => {
  it('shows its heading, the sample data label and Request access', () => {
    renderAt(path);
    expect(screen.getByRole('heading', { level: 1, name: heading })).toBeTruthy();
    expect(screen.getByText('Sample data: fictional company')).toBeTruthy();
    const header = screen.getByRole('banner');
    const cta = within(header).getByRole('link', { name: /^Request access/ });
    expect(cta.getAttribute('href')).toMatch(/utm_source=github&utm_medium=demo&utm_campaign=legacy-health-scanner#contact-form$/);
  });
});

describe('screens', () => {
  it('shows the score and coverage', () => {
    renderAt('/score');
    const score = screen.getByRole('region', { name: 'Health score' });
    expect(within(score).getByText('34')).toBeTruthy();
    expect(within(score).getByText('10 of 10 checks ran')).toBeTruthy();
  });

  it('shows a category with its score and findings', () => {
    renderAt('/categories/dependencies');
    expect(screen.getByText('6')).toBeTruthy();
    expect(screen.getByRole('heading', { name: '2 findings' })).toBeTruthy();
  });

  it('limits the preview to five findings and counts the rest', () => {
    renderAt('/preview');
    expect(screen.getByRole('heading', { name: '18 more findings in the full report' })).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Top 5 findings' })).toBeTruthy();
  });

  it('shows all four waves and the illustrative label on the report', () => {
    renderAt('/report');
    for (const w of ['1. Close exposed gaps', '2. Beat the deadlines', '3. Modernize', '4. Replace and retire']) {
      expect(screen.getByRole('heading', { name: w })).toBeTruthy();
    }
    expect(screen.getByText(/Illustrative estimates/)).toBeTruthy();
    expect(screen.getAllByRole('row')).toHaveLength(23 + 4);
  });

  it('shows the scoring method on the about page', () => {
    renderAt('/about');
    expect(screen.getByRole('heading', { name: 'How the score works' })).toBeTruthy();
    expect(screen.getByText(/Sphere's own judgment/)).toBeTruthy();
  });

  it('shows not found for an unknown finding, category or path', () => {
    for (const path of ['/findings/nope', '/categories/nope', '/nope']) {
      const { unmount } = render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />);
      expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeTruthy();
      unmount();
    }
  });
});

describe('findings filters', () => {
  it('reads filters from the URL', () => {
    renderAt('/findings?severity=critical');
    expect(screen.getByText('Showing 5 of 23 findings')).toBeTruthy();
  });

  it('combines filters and search', () => {
    renderAt('/findings?category=platform&system=Warehouse%20Desk');
    expect(screen.getByText('Showing 2 of 23 findings')).toBeTruthy();
    renderAt('/findings?q=sql%20server');
  });

  it('writes filters to the URL and clears them', async () => {
    const router = renderAt('/findings');
    await act(async () => {
      fireEvent.change(screen.getByLabelText('Severity'), { target: { value: 'low' } });
    });
    expect(router.state.location.search).toBe('?severity=low');
    expect(screen.getByText('Showing 1 of 23 findings')).toBeTruthy();
    await act(async () => {
      fireEvent.change(screen.getByLabelText('Search'), { target: { value: 'session' } });
    });
    expect(router.state.location.search).toBe('?severity=low&q=session');
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Clear filters' }));
    });
    expect(router.state.location.search).toBe('');
    expect(screen.getByText(`Showing ${findings.length} of 23 findings`)).toBeTruthy();
  });

  it('says so when nothing matches', () => {
    renderAt('/findings?q=no-such-thing');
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
    renderAt('/privacy');
    const policy = screen.getAllByRole('link', { name: /Sphere privacy policy/ })[0];
    expect(policy?.getAttribute('href')).toMatch(/^https:\/\/www\.sphereinc\.com\/privacy\?utm_source=github/);
    expect(screen.getAllByText(/No cookies, no analytics/).length).toBeGreaterThan(0);
  });
});
