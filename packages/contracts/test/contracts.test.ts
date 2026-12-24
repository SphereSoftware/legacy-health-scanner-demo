import { describe, expect, it } from 'vitest';
import {
  CATEGORIES, CATEGORY_OF_CHECK, CHECK_IDS, DemoDataSchema, FindingSchema, FullReportSchema, PreviewResultSchema, ReportNoteSchema,
  ScanSummarySchema,
} from '../src';

const finding = {
  id: 'C1:sf-workflow-rules', checkId: 'C1', category: 'custom-code', severity: 'critical',
  title: 'Apex code on API versions that Salesforce has retired',
  businessEffect: 'Deployments of this code fail, so fixes to billing wait.', effectArea: 'risk',
  whyItMatters: 'w', nextStep: 'n',
  affected: ['InvoiceSync'], affectedCount: 1, evidence: [{ source: 'classes/InvoiceSync.cls-meta.xml', location: 'apiVersion', detail: '28.0' }],
  confidence: 'confirmed', deadline: '2025-06-01',
};

const summary = {
  platform: 'salesforce', scannedAt: '2026-12-23T12:00:00.000Z', factsDate: '2026-12-23',
  contents: { codeUnits: 1, customFields: 0, customObjects: 0, integrations: 0 }, release: null,
  score: 34, band: 'critical',
  categories: CATEGORIES.map((category) => ({ category, score: null, findingCount: 0 })),
  checksRun: 1, checksTotal: 9, checksSkipped: [], findingCounts: { critical: 1, high: 0, medium: 0, low: 0 },
  notices: [],
};

describe('contracts', () => {
  it('accepts a valid finding and rejects unknown values', () => {
    expect(FindingSchema.parse(finding)).toEqual(finding);
    expect(FindingSchema.safeParse({ ...finding, severity: 'urgent' }).success).toBe(false);
    expect(FindingSchema.safeParse({ ...finding, deadline: '10/10/2023' }).success).toBe(false);
    expect(FindingSchema.safeParse({ ...finding, effectArea: 'morale' }).success).toBe(false);
    expect(FindingSchema.safeParse({ ...finding, businessEffect: '' }).success).toBe(false);
  });

  it('requires every severity in the counts, a known platform and nine checks in total', () => {
    expect(ScanSummarySchema.parse(summary)).toEqual(summary);
    expect(ScanSummarySchema.safeParse({ ...summary, findingCounts: { critical: 1 } }).success).toBe(false);
    expect(ScanSummarySchema.safeParse({ ...summary, checksTotal: 10 }).success).toBe(false);
    expect(ScanSummarySchema.safeParse({ ...summary, score: 101 }).success).toBe(false);
    expect(ScanSummarySchema.safeParse({ ...summary, platform: 'oracle-ebs' }).success).toBe(false);
  });

  it('limits the preview to five findings', () => {
    expect(PreviewResultSchema.safeParse({ summary, topFindings: Array(5).fill(finding), hiddenFindingCount: 18 }).success).toBe(true);
    expect(PreviewResultSchema.safeParse({ summary, topFindings: Array(6).fill(finding), hiddenFindingCount: 18 }).success).toBe(false);
  });

  it('marks the full report as a sample', () => {
    expect(FullReportSchema.safeParse({ summary, findings: [finding], isSample: true }).success).toBe(true);
    expect(FullReportSchema.safeParse({ summary, findings: [finding], isSample: false }).success).toBe(false);
  });

  it('labels report notes only with the known labels', () => {
    expect(ReportNoteSchema.safeParse({ label: 'Next', text: 'Check ten renewals.' }).success).toBe(true);
    expect(ReportNoteSchema.safeParse({ label: 'Effort', text: '2 to 6 weeks' }).success).toBe(false);
  });

  it('needs one demo sample per platform', () => {
    expect(DemoDataSchema.shape.samples.safeParse([]).success).toBe(false);
  });

  it('maps every check to one of the four categories', () => {
    expect(Object.keys(CATEGORY_OF_CHECK)).toEqual([...CHECK_IDS]);
    expect(new Set(Object.values(CATEGORY_OF_CHECK))).toEqual(new Set(CATEGORIES));
  });
});
