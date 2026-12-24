import { z } from 'zod';

/**
 * Data contracts for scan results, shared by every app that shows them.
 * Types are inferred from the schemas so the two can never drift apart.
 */

/** The CRM and ERP platforms the scanner reads. Each has its own export format. */
export const PLATFORMS = ['salesforce', 'dynamics365', 'sap', 'netsuite'] as const;
export const SEVERITIES = ['critical', 'high', 'medium', 'low'] as const;
/** The four areas of the result: custom code, unused fields, outdated integrations, security. */
export const CATEGORIES = ['custom-code', 'unused-fields', 'integrations', 'security'] as const;
export const CHECK_IDS = ['C1', 'C2', 'F1', 'F2', 'I1', 'I2', 'S1', 'S2', 'S3'] as const;
export const BANDS = ['healthy', 'needs-attention', 'at-risk', 'critical'] as const;
/** What a finding costs the business: money, exposure, or time lost in daily work. */
export const EFFECT_AREAS = ['cost', 'risk', 'daily-work'] as const;

export const PlatformSchema = z.enum(PLATFORMS);
export const SeveritySchema = z.enum(SEVERITIES);
export const CategorySchema = z.enum(CATEGORIES);
export const CheckIdSchema = z.enum(CHECK_IDS);
export const BandSchema = z.enum(BANDS);
export const EffectAreaSchema = z.enum(EFFECT_AREAS);

export type Platform = z.infer<typeof PlatformSchema>;
export type Severity = z.infer<typeof SeveritySchema>;
export type Category = z.infer<typeof CategorySchema>;
export type CheckId = z.infer<typeof CheckIdSchema>;
export type Band = z.infer<typeof BandSchema>;
export type EffectArea = z.infer<typeof EffectAreaSchema>;

const IsoDate = z.iso.date();

export const EvidenceSchema = z.object({
  /** The file inside the export. */
  source: z.string(),
  /** Where in that file, such as an element or a line. */
  location: z.string(),
  detail: z.string(),
});
export type Evidence = z.infer<typeof EvidenceSchema>;

export const FindingSchema = z.object({
  id: z.string().min(1),
  checkId: CheckIdSchema,
  category: CategorySchema,
  severity: SeveritySchema,
  title: z.string().min(1),
  /** One sentence on the effect on cost, risk or daily work. Shown before the technical detail. */
  businessEffect: z.string().min(1),
  effectArea: EffectAreaSchema,
  whyItMatters: z.string().min(1),
  nextStep: z.string().min(1),
  /** Code, objects, fields or integrations the finding is about. */
  affected: z.array(z.string()),
  /** How many items are affected in total; `affected` may list only the first ones. */
  affectedCount: z.number().int().min(0),
  evidence: z.array(EvidenceSchema),
  confidence: z.enum(['confirmed', 'needs-confirmation']),
  /** When the vendor retired the feature or ends its support, if known. */
  deadline: IsoDate.optional(),
});
export type Finding = z.infer<typeof FindingSchema>;

export const CategoryScoreSchema = z.object({
  category: CategorySchema,
  score: z.number().int().min(0).max(100).nullable(),
  findingCount: z.number().int().min(0),
});
export type CategoryScore = z.infer<typeof CategoryScoreSchema>;

/** Something the result screen must say, such as a part of the export that was not read. */
export const NoticeSchema = z.object({
  code: z.string(),
  message: z.string(),
});
export type Notice = z.infer<typeof NoticeSchema>;

/** The platform release, for platforms that the customer upgrades (SAP). Not scored. */
export const ReleaseStatusSchema = z.object({
  name: z.string(),
  status: z.enum(['supported', 'ending-soon', 'ended', 'unknown']),
  /** End of mainstream maintenance, if known. */
  endsOn: IsoDate.optional(),
  note: z.string(),
});
export type ReleaseStatus = z.infer<typeof ReleaseStatusSchema>;

/** What the export contained, so the reader can judge coverage. */
export const ExportContentsSchema = z.object({
  codeUnits: z.number().int().min(0),
  customFields: z.number().int().min(0),
  customObjects: z.number().int().min(0),
  integrations: z.number().int().min(0),
});
export type ExportContents = z.infer<typeof ExportContentsSchema>;

export const ScanSummarySchema = z.object({
  platform: PlatformSchema,
  scannedAt: z.iso.datetime(),
  /** Date of the platform facts (retired features, support dates) the checks used. */
  factsDate: IsoDate,
  contents: ExportContentsSchema,
  release: ReleaseStatusSchema.nullable(),
  score: z.number().int().min(0).max(100).nullable(),
  band: BandSchema.nullable(),
  categories: z.array(CategoryScoreSchema).length(CATEGORIES.length),
  checksRun: z.number().int().min(0).max(CHECK_IDS.length),
  checksTotal: z.literal(CHECK_IDS.length),
  checksSkipped: z.array(z.object({ checkId: CheckIdSchema, reason: z.string() })),
  findingCounts: z.record(SeveritySchema, z.number().int().min(0)),
  notices: z.array(NoticeSchema),
});
export type ScanSummary = z.infer<typeof ScanSummarySchema>;

export const PreviewResultSchema = z.object({
  summary: ScanSummarySchema,
  topFindings: z.array(FindingSchema).max(5),
  hiddenFindingCount: z.number().int().min(0),
});
export type PreviewResult = z.infer<typeof PreviewResultSchema>;

/** Demo only: the full report is never produced for real clients by this project. */
export const FullReportSchema = z.object({
  summary: ScanSummarySchema,
  findings: z.array(FindingSchema),
  isSample: z.literal(true),
});
export type FullReport = z.infer<typeof FullReportSchema>;

export const ApiErrorSchema = z.object({
  code: z.string(),
  message: z.string(),
  details: z.array(z.string()),
});
export type ApiError = z.infer<typeof ApiErrorSchema>;

export const HealthResponseSchema = z.object({
  status: z.literal('ok'),
  version: z.string(),
  factsDate: IsoDate,
  platforms: z.array(PlatformSchema),
});
export type HealthResponse = z.infer<typeof HealthResponseSchema>;

export const CATEGORY_OF_CHECK: Record<CheckId, Category> = {
  C1: 'custom-code',
  C2: 'custom-code',
  F1: 'unused-fields',
  F2: 'unused-fields',
  I1: 'integrations',
  I2: 'integrations',
  S1: 'security',
  S2: 'security',
  S3: 'security',
};

export const SEVERITY_RANK: Record<Severity, number> = { critical: 0, high: 1, medium: 2, low: 3 };

/**
 * The scoring method as shown in "How the score works", delivered as data
 * so the screens can show it without any scoring code.
 */
export const ScoringMethodSchema = z.object({
  checks: z.array(z.object({
    checkId: CheckIdSchema,
    name: z.string(),
    category: CategorySchema,
    weight: z.number().positive(),
    /** What the check reads in each platform's export. Missing: the check does not run there. */
    reads: z.partialRecord(PlatformSchema, z.string()),
  })).length(CHECK_IDS.length),
  points: z.object({ critical: z.number(), high: z.number(), medium: z.number(), low: z.number(), pass: z.number() }),
  criticalCap: z.number().int(),
  bands: z.array(z.object({ band: BandSchema, min: z.number().int(), label: z.string() })).length(BANDS.length),
});
export type ScoringMethod = z.infer<typeof ScoringMethodSchema>;

/** A fictional company behind one platform's sample results. */
export const SampleCompanySchema = z.object({
  name: z.string(),
  industry: z.string(),
  /** One sentence on what the company runs on the platform. */
  about: z.string(),
});
export type SampleCompany = z.infer<typeof SampleCompanySchema>;

/** The labelled notes under a section of the sample report, in the order they are shown. */
export const REPORT_NOTE_LABELS = ['What we don\'t know', 'Next', 'Plan for', 'Timing'] as const;
export const ReportNoteSchema = z.object({ label: z.enum(REPORT_NOTE_LABELS), text: z.string().min(1) });
export type ReportNote = z.infer<typeof ReportNoteSchema>;

/** One numbered section of the sample report, and the findings it covers. */
export const ReportSectionSchema = z.object({
  title: z.string().min(1),
  paragraphs: z.array(z.string().min(1)).min(1),
  notes: z.array(ReportNoteSchema),
  findingIds: z.array(z.string()),
});
export type ReportSection = z.infer<typeof ReportSectionSchema>;

/** An item under "What can wait", and the findings it covers. */
export const ReportItemSchema = z.object({ title: z.string().min(1), text: z.string().min(1), findingIds: z.array(z.string()) });
export type ReportItem = z.infer<typeof ReportItemSchema>;

/** The written sample report: what a Sphere engineer would write after a review. No time estimates. */
export const SampleWriteupSchema = z.object({
  inShort: z.array(z.string().min(1)).min(1),
  sections: z.array(ReportSectionSchema).min(1),
  canWait: z.array(ReportItemSchema),
  leaveAlone: z.array(z.string().min(1)),
  notCovered: z.array(z.string().min(1)),
});
export type SampleWriteup = z.infer<typeof SampleWriteupSchema>;

export const DemoSampleSchema = z.object({
  platform: PlatformSchema,
  company: SampleCompanySchema,
  /** The written report, as a Sphere engineer would write it after a review. */
  writeup: SampleWriteupSchema,
  report: FullReportSchema,
});
export type DemoSample = z.infer<typeof DemoSampleSchema>;

/** Precomputed sample data behind every demo screen: one sample per platform. */
export const DemoDataSchema = z.object({
  samples: z.array(DemoSampleSchema).length(PLATFORMS.length),
  method: ScoringMethodSchema,
});
export type DemoData = z.infer<typeof DemoDataSchema>;
