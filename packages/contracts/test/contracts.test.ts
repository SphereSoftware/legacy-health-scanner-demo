import { describe, expect, it } from 'vitest';
import { CATEGORY_OF_CHECK, CHECK_IDS, FindingSchema, FullReportSchema, PreviewResultSchema, ScanSummarySchema } from '../src';

const finding = {
  id: 'R2:windows-server:2012-r2', checkId: 'R2', category: 'platform', severity: 'critical',
  title: 'Windows Server 2012 R2 is out of support', whyItMatters: 'w', nextStep: 'n',
  affectedSystems: ['Order Portal'], evidence: [{ source: 'inventory', location: 'line 3', detail: 'd' }],
  confidence: 'confirmed', supportEnded: '2023-10-10',
};

const summary = {
  scannedAt: '2026-12-23T12:00:00.000Z', lifecycleDataDate: '2026-12-23', systemCount: 1, score: 34, band: 'critical',
  categories: ['platform', 'dependencies', 'security', 'architecture', 'delivery'].map((category) => ({ category, score: null, findingCount: 0 })),
  checksRun: 1, checksTotal: 10, checksSkipped: [], findingCounts: { critical: 1, high: 0, medium: 0, low: 0 },
  unrecognized: [], skippedRows: [], notices: [],
};

describe('contracts', () => {
  it('accepts a valid finding and rejects unknown values', () => {
    expect(FindingSchema.parse(finding)).toEqual(finding);
    expect(FindingSchema.safeParse({ ...finding, severity: 'urgent' }).success).toBe(false);
    expect(FindingSchema.safeParse({ ...finding, supportEnded: '10/10/2023' }).success).toBe(false);
  });

  it('requires every severity in the counts and exactly ten checks in total', () => {
    expect(ScanSummarySchema.parse(summary)).toEqual(summary);
    expect(ScanSummarySchema.safeParse({ ...summary, findingCounts: { critical: 1 } }).success).toBe(false);
    expect(ScanSummarySchema.safeParse({ ...summary, checksTotal: 9 }).success).toBe(false);
    expect(ScanSummarySchema.safeParse({ ...summary, score: 101 }).success).toBe(false);
  });

  it('limits the preview to five findings', () => {
    expect(PreviewResultSchema.safeParse({ summary, topFindings: Array(5).fill(finding), hiddenFindingCount: 18 }).success).toBe(true);
    expect(PreviewResultSchema.safeParse({ summary, topFindings: Array(6).fill(finding), hiddenFindingCount: 18 }).success).toBe(false);
  });

  it('marks the full report as a sample', () => {
    const planned = { ...finding, effort: 'M', wave: 2, order: 11, dependsOn: [] };
    expect(FullReportSchema.safeParse({ summary, findings: [planned], isSample: true }).success).toBe(true);
    expect(FullReportSchema.safeParse({ summary, findings: [planned], isSample: false }).success).toBe(false);
    expect(FullReportSchema.safeParse({ summary, findings: [{ ...planned, wave: 5 }], isSample: true }).success).toBe(false);
  });

  it('maps every check to a category', () => {
    expect(Object.keys(CATEGORY_OF_CHECK)).toEqual([...CHECK_IDS]);
  });
});
