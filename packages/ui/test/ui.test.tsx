import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { Finding, PreviewResult, ScanSummary } from '@lhs/contracts';
import {
  BAND_FLOORS, CategoryCards, FindingCard, PlatformPicker, PreviewResultView, PRIVACY_CONTACT, PrivacyNotice, RequestCta, ResultNotes,
  SampleDataLabel, ScoreGauge, ScoreSummary, SeverityBadge, Wordmark, bandOf, requestLink, withUtm,
} from '../src';

const summary: ScanSummary = {
  platform: 'sap', scannedAt: '2026-12-23T12:00:00.000Z', factsDate: '2026-12-23',
  contents: { codeUnits: 20, customFields: 9, customObjects: 22, integrations: 6 },
  release: { name: 'SAP ECC 6.0, enhancement package 7', status: 'ending-soon', endsOn: '2027-12-31', note: 'Mainstream maintenance ends at the end of 2027.' },
  score: 34, band: 'critical',
  categories: [
    { category: 'custom-code', score: 29, findingCount: 7 },
    { category: 'unused-fields', score: 88, findingCount: 2 },
    { category: 'integrations', score: 62, findingCount: 4 },
    { category: 'security', score: null, findingCount: 0 },
  ],
  checksRun: 7, checksTotal: 9,
  checksSkipped: [{ checkId: 'S1', reason: 'SAP keeps stored logon passwords in secure storage.' }],
  findingCounts: { critical: 1, high: 5, medium: 4, low: 0 },
  notices: [{ code: 'X', message: 'custom-objects.csv is not in the extract.' }],
};

const finding = (i: number): Finding => ({
  id: `C1:x:${i}`, checkId: 'C1', category: 'custom-code', severity: 'critical', title: `Finding ${i}`,
  businessEffect: `Effect ${i} on the business, which a buyer understands.`, effectArea: 'cost',
  whyItMatters: `Why ${i}`, nextStep: `Next ${i}`, affected: ['<b>ZSD_ORDER_UPLOAD</b>', 'ZMM_GR_POSTING'], affectedCount: 14,
  evidence: [{ source: 'atc-findings.csv', location: 'line 3', detail: 'Read of table KONV' }],
  confidence: 'needs-confirmation', deadline: '2027-12-31',
});

describe('links', () => {
  it('adds the demo parameters before the fragment', () => {
    expect(withUtm('https://www.sphereinc.com/services/platform-reboot#contact-form', 'demo')).toBe(
      'https://www.sphereinc.com/services/platform-reboot?utm_source=github&utm_medium=demo&utm_campaign=legacy-health-scanner#contact-form',
    );
  });

  it('names the tool, what was asked for and the platform on request links, and nothing from a scan', () => {
    const url = new URL(requestLink('https://www.sphereinc.com/contact#form', 'preview', 'report', 'netsuite'));
    expect(Object.fromEntries(url.searchParams)).toEqual({
      tool: 'legacy-health-scanner', intent: 'report', platform: 'netsuite',
      utm_source: 'preview', utm_medium: 'app', utm_campaign: 'legacy-health-scanner', utm_content: 'report',
    });
    expect(url.hash).toBe('#form');
  });
});

describe('bands', () => {
  it('uses the scanner bands: 80, 60 and 40', () => {
    expect(BAND_FLOORS.map((b) => b.min)).toEqual([80, 60, 40, 0]);
    expect([100, 80, 79, 60, 59, 40, 39, 0].map(bandOf)).toEqual(['healthy', 'healthy', 'needs-attention', 'needs-attention', 'at-risk', 'at-risk', 'critical', 'critical']);
  });
});

describe('components', () => {
  it('labels every screen "Demo: sample data"', () => {
    render(<SampleDataLabel />);
    expect(screen.getByText('Demo: sample data')).toBeTruthy();
  });

  it('shows severity as a word, not only a color', () => {
    render(<SeverityBadge severity="high" />);
    expect(screen.getByText('High')).toBeTruthy();
  });

  it('draws the gauge with the score, band word and all four bands, named for screen readers', () => {
    const { container } = render(<ScoreGauge score={45} band="at-risk" />);
    expect(screen.getByRole('img', { name: 'Health score 45 out of 100: At risk' })).toBeTruthy();
    expect(screen.getByText('45')).toBeTruthy();
    expect(screen.getByText('At risk')).toBeTruthy();
    expect(container.querySelectorAll('path')).toHaveLength(4);
    for (const t of ['0', '40', '60', '80', '100']) expect(within(container.querySelector('svg') as unknown as HTMLElement).getByText(t)).toBeTruthy();
  });

  it('shows the score, what the band means, coverage and the release status', () => {
    render(<ScoreSummary summary={summary} />);
    expect(screen.getByText('34')).toBeTruthy();
    expect(screen.getByText(/need action now/)).toBeTruthy();
    expect(screen.getByText('7 of 9 checks ran')).toBeTruthy();
    expect(screen.getByText(/Mainstream maintenance ends soon, on 31 December 2027\./)).toBeTruthy();
    expect(screen.getByText(/limits the score to 79/)).toBeTruthy();
  });

  it('shows no score when no check ran', () => {
    render(<ScoreSummary summary={{ ...summary, score: null, band: null, checksRun: 0 }} />);
    expect(screen.getByText(/No score/)).toBeTruthy();
  });

  it('colors each category card by its band, keeps the band word, and says "Not checked" when empty', () => {
    render(<CategoryCards categories={summary.categories} />);
    const card = (name: string) => screen.getByText(name).closest('div') as HTMLElement;
    expect(within(card('Custom code')).getByText('Critical')).toBeTruthy();
    expect(card('Custom code').className).toContain('bg-band-critical-tint');
    // 88 with two findings: high, but not "Healthy" above a list of findings.
    expect(within(card('Unused fields')).getByText('Minor issues')).toBeTruthy();
    expect(card('Unused fields').className).toContain('bg-band-healthy-tint');
    expect(within(card('Security')).getByText('Not checked')).toBeTruthy();
    expect(screen.getByText('Outdated integrations')).toBeTruthy();
  });

  it('says "Healthy" for a high category score only when it has no findings', () => {
    render(<CategoryCards categories={[{ category: 'unused-fields', score: 95, findingCount: 0 }, ...summary.categories.slice(1)]} />);
    expect(screen.getByText('Healthy')).toBeTruthy();
  });

  it('leads a finding with its business effect, before any technical detail', () => {
    const { container } = render(<FindingCard finding={finding(1)} />);
    const summaryEl = container.querySelector('summary') as HTMLElement;
    expect(within(summaryEl).getByText(/Effect 1 on the business/)).toBeTruthy();
    expect(within(summaryEl).getByText('Cost:')).toBeTruthy();
    expect(within(summaryEl).queryByText('Why 1')).toBeNull();
  });

  it('renders names as text, not HTML, and says how many more are affected', () => {
    const { container } = render(<FindingCard finding={finding(1)} defaultOpen />);
    expect(container.querySelector('b')).toBeNull();
    expect(container.textContent).toContain('<b>ZSD_ORDER_UPLOAD</b>, ZMM_GR_POSTING, and 12 more');
  });

  it('expands a finding to show why it matters, the next step, evidence, confidence and the vendor date', () => {
    const { container } = render(<FindingCard finding={finding(1)} />);
    const details = container.querySelector('details') as HTMLDetailsElement;
    expect(details.open).toBe(false);
    fireEvent.click(screen.getByText('Finding 1'));
    details.open = true;
    expect(within(details).getByText('Why 1')).toBeTruthy();
    expect(within(details).getByText('Next 1')).toBeTruthy();
    expect(within(details).getByText(/atc-findings.csv, line 3/)).toBeTruthy();
    expect(within(details).getByText(/needs confirmation/)).toBeTruthy();
    expect(within(details).getByText(/31 December 2027/)).toBeTruthy();
  });

  it('lists what was not scored', () => {
    render(<ResultNotes summary={summary} />);
    expect(screen.getByText(/secure storage/)).toBeTruthy();
    expect(screen.getByText(/custom-objects.csv is not in the extract/)).toBeTruthy();
  });

  it('offers the four platforms and marks the current one', () => {
    render(<PlatformPicker current="sap" renderLink={(p, cls, children, current) => <a href={`/${p}`} className={cls} aria-current={current ? 'page' : undefined}>{children}</a>} />);
    const links = screen.getAllByRole('link');
    expect(links.map((l) => l.textContent)).toEqual(['SalesforceCRM', 'Dynamics 365CRM', 'SAP ECCERP', 'NetSuiteERP']);
    expect(links[2]?.getAttribute('aria-current')).toBe('page');
  });

  it('says what happens after the request form', () => {
    render(<RequestCta heading="Run it on your own SAP" text="t" requestAccessUrl="https://a" fullReportUrl="https://b" nextSteps={['A Sphere expert replies.', 'You get the preview.']} />);
    expect(screen.getByRole('link', { name: /Request access/ }).getAttribute('href')).toBe('https://a');
    expect(screen.getByRole('link', { name: /Get the full report/ }).getAttribute('href')).toBe('https://b');
    expect(screen.getByText('A Sphere expert replies.')).toBeTruthy();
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
    expect(screen.getByText(/adds effort estimates and a recommended order of fixes/)).toBeTruthy();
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
