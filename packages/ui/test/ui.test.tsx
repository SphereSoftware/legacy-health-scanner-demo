import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { Finding, PreviewResult, ScanSummary } from '@lhs/contracts';
import { CategoryTiles, FindingCard, PreviewResultView, PRIVACY_CONTACT, PrivacyNotice, ResultNotes, ScoreSummary, SeverityBadge, Wordmark, withUtm } from '../src';

const summary: ScanSummary = {
  scannedAt: '2026-12-23T12:00:00.000Z', lifecycleDataDate: '2026-12-23', systemCount: 5, score: 34, band: 'critical',
  categories: [
    { category: 'platform', score: 33, findingCount: 9 },
    { category: 'dependencies', score: 6, findingCount: 2 },
    { category: 'security', score: null, findingCount: 0 },
    { category: 'architecture', score: 55, findingCount: 1 },
    { category: 'delivery', score: 68, findingCount: 3 },
  ],
  checksRun: 7, checksTotal: 10,
  checksSkipped: [{ checkId: 'S1', reason: 'Needs a .NET configuration file.' }],
  findingCounts: { critical: 5, high: 5, medium: 4, low: 0 },
  unrecognized: [{ product: 'ZebraLink Bridge', version: '3.2', system: 'Reporting Jobs' }],
  skippedRows: [{ line: 4, field: 'criticality', reason: 'criticality must be high, medium or low.' }],
  notices: [],
};

const finding = (i: number): Finding => ({
  id: `R2:x:${i}`, checkId: 'R2', category: 'platform', severity: 'critical', title: `Finding ${i}`,
  whyItMatters: `Why ${i}`, nextStep: `Next ${i}`, affectedSystems: ['<b>Order Portal</b>'],
  evidence: [{ source: 'inventory.csv', location: 'line 3', detail: 'Order Portal, Web server: Windows Server 2012 R2' }],
  confidence: 'needs-confirmation', supportEnded: '2023-10-10',
});

describe('withUtm', () => {
  it('adds the demo parameters before the fragment', () => {
    expect(withUtm('https://www.sphereinc.com/services/platform-reboot#contact-form', 'demo')).toBe(
      'https://www.sphereinc.com/services/platform-reboot?utm_source=github&utm_medium=demo&utm_campaign=legacy-health-scanner#contact-form',
    );
  });
  it('keeps an existing query and uses the preview parameters', () => {
    expect(withUtm('https://example.com/a?x=1', 'preview')).toBe(
      'https://example.com/a?x=1&utm_source=preview&utm_medium=app&utm_campaign=legacy-health-scanner',
    );
  });
});

describe('components', () => {
  it('shows severity as a word, not only a color', () => {
    render(<SeverityBadge severity="high" />);
    expect(screen.getByText('High')).toBeTruthy();
  });

  it('shows the score, band and coverage', () => {
    render(<ScoreSummary summary={summary} />);
    expect(screen.getByText('34')).toBeTruthy();
    expect(screen.getByText('Critical')).toBeTruthy();
    expect(screen.getByText('7 of 10 checks ran')).toBeTruthy();
    expect(screen.getByText(/limits the score to 79/)).toBeTruthy();
    expect(screen.queryByText(/more than 90 days old/)).toBeNull();
  });

  it('warns when the lifecycle data is more than 90 days old', () => {
    render(<ScoreSummary summary={{ ...summary, lifecycleDataDate: '2026-09-23' }} />);
    expect(screen.getByText(/more than 90 days old/)).toBeTruthy();
  });

  it('shows no score when no check ran', () => {
    render(<ScoreSummary summary={{ ...summary, score: null, band: null, checksRun: 0 }} />);
    expect(screen.getByText(/No score/)).toBeTruthy();
  });

  it('shows "Not checked" for an empty category, never 0 or 100', () => {
    render(<CategoryTiles categories={summary.categories} />);
    const security = screen.getByText('Security').closest('div') as HTMLElement;
    expect(within(security).getByText('Not checked')).toBeTruthy();
  });

  it('renders system names as text, not HTML', () => {
    const { container } = render(<FindingCard finding={finding(1)} />);
    expect(container.querySelector('b')).toBeNull();
    expect(container.textContent).toContain('<b>Order Portal</b>');
  });

  it('expands a finding to show why it matters, the next step, evidence and confidence', () => {
    const { container } = render(<FindingCard finding={finding(1)} />);
    const details = container.querySelector('details') as HTMLDetailsElement;
    expect(details.open).toBe(false);
    fireEvent.click(screen.getByText('Finding 1'));
    details.open = true;
    expect(within(details).getByText('Why 1')).toBeTruthy();
    expect(within(details).getByText('Next 1')).toBeTruthy();
    expect(within(details).getByText(/inventory.csv, line 3/)).toBeTruthy();
    expect(within(details).getByText(/needs confirmation/)).toBeTruthy();
  });

  it('lists what was not scored', () => {
    render(<ResultNotes summary={summary} />);
    expect(screen.getByText('Not recognized, not scored')).toBeTruthy();
    expect(screen.getByText(/ZebraLink Bridge 3.2/)).toBeTruthy();
    expect(screen.getByText(/Line 4, criticality/)).toBeTruthy();
    expect(screen.getByText(/Needs a .NET configuration file/)).toBeTruthy();
  });
});

describe('PreviewResultView', () => {
  const result = (shown: number, hidden: number): PreviewResult => ({
    summary, topFindings: Array.from({ length: shown }, (_, i) => finding(i + 1)), hiddenFindingCount: hidden,
  });

  it('says how many findings it hides, as a real count', () => {
    render(<PreviewResultView result={result(5, 18)} fullReportUrl="https://example.com" />);
    expect(screen.getByRole('heading', { name: '18 more findings in the full report' })).toBeTruthy();
    expect(screen.getByRole('link', { name: /Get the full report/ }).getAttribute('href')).toBe('https://example.com');
    expect(screen.getByText(/Nothing is sent automatically/)).toBeTruthy();
    expect(screen.getByText(/not a security audit/)).toBeTruthy();
  });

  it('drops the "more" line with five findings or fewer, and explains what the report adds', () => {
    render(<PreviewResultView result={result(3, 0)} fullReportUrl="https://example.com" />);
    expect(screen.queryByText(/more finding/)).toBeNull();
    expect(screen.getByText(/adds effort estimates and an order of fixes/)).toBeTruthy();
    expect(screen.getAllByRole('listitem').filter((li) => li.textContent?.includes('Finding'))).toHaveLength(3);
  });

  it('uses the singular for one hidden finding', () => {
    render(<PreviewResultView result={result(5, 1)} fullReportUrl="https://example.com" />);
    expect(screen.getByRole('heading', { name: '1 more finding in the full report' })).toBeTruthy();
  });
});

describe('Wordmark', () => {
  it('shows the Sphere logo as an image named Sphere, with the product name as text', () => {
    render(<Wordmark />);
    const logo = screen.getByRole('img', { name: 'Sphere' });
    expect(logo.tagName.toLowerCase()).toBe('svg');
    expect(logo.querySelectorAll('path').length).toBeGreaterThan(0);
    expect(screen.getByText('Legacy Health Scanner')).toBeTruthy();
  });
});

describe('PrivacyNotice', () => {
  it('covers the demo, the preview, links and a contact, and links to the company policy', () => {
    render(<PrivacyNotice companyPolicyUrl="https://example.com/privacy" />);
    for (const name of ['In short', 'The demo', 'The preview', 'Links to Sphere', 'Questions']) {
      expect(screen.getByRole('heading', { name })).toBeTruthy();
    }
    expect(screen.getByRole('link', { name: /Sphere privacy policy/ }).getAttribute('href')).toBe('https://example.com/privacy');
    expect(screen.getByRole('link', { name: PRIVACY_CONTACT }).getAttribute('href')).toBe(`mailto:${PRIVACY_CONTACT}`);
  });
});
