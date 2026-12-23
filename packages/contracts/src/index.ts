import { z } from 'zod';

/**
 * Data contracts for scan results, shared by every app that shows them.
 * Types are inferred from the schemas so the two can never drift apart.
 */

export const SEVERITIES = ['critical', 'high', 'medium', 'low'] as const;
export const CATEGORIES = ['platform', 'dependencies', 'security', 'architecture', 'delivery'] as const;
export const CHECK_IDS = ['R1', 'R2', 'R3', 'R4', 'R5', 'S1', 'S2', 'S3', 'M1', 'O1'] as const;
export const BANDS = ['healthy', 'needs-attention', 'at-risk', 'critical'] as const;
export const EFFORTS = ['S', 'M', 'L', 'XL'] as const;

export const SeveritySchema = z.enum(SEVERITIES);
export const CategorySchema = z.enum(CATEGORIES);
export const CheckIdSchema = z.enum(CHECK_IDS);
export const BandSchema = z.enum(BANDS);
export const EffortSchema = z.enum(EFFORTS);

export type Severity = z.infer<typeof SeveritySchema>;
export type Category = z.infer<typeof CategorySchema>;
export type CheckId = z.infer<typeof CheckIdSchema>;
export type Band = z.infer<typeof BandSchema>;
export type Effort = z.infer<typeof EffortSchema>;

const IsoDate = z.iso.date();

export const EvidenceSchema = z.object({
  source: z.string(),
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
  whyItMatters: z.string().min(1),
  nextStep: z.string().min(1),
  affectedSystems: z.array(z.string()),
  evidence: z.array(EvidenceSchema),
  confidence: z.enum(['confirmed', 'needs-confirmation']),
  supportEnded: IsoDate.optional(),
});
export type Finding = z.infer<typeof FindingSchema>;

export const CategoryScoreSchema = z.object({
  category: CategorySchema,
  score: z.number().int().min(0).max(100).nullable(),
  findingCount: z.number().int().min(0),
});
export type CategoryScore = z.infer<typeof CategoryScoreSchema>;

/** A row of the inventory that could not be used. Never carries the row's values. */
export const SkippedRowSchema = z.object({
  line: z.number().int().min(1),
  field: z.string(),
  reason: z.string(),
});
export type SkippedRow = z.infer<typeof SkippedRowSchema>;

/** Something the result screen must say, such as a section that was not checked. */
export const NoticeSchema = z.object({
  code: z.string(),
  message: z.string(),
});
export type Notice = z.infer<typeof NoticeSchema>;

export const ScanSummarySchema = z.object({
  scannedAt: z.iso.datetime(),
  lifecycleDataDate: IsoDate,
  systemCount: z.number().int().min(0),
  score: z.number().int().min(0).max(100).nullable(),
  band: BandSchema.nullable(),
  categories: z.array(CategoryScoreSchema).length(CATEGORIES.length),
  checksRun: z.number().int().min(0).max(10),
  checksTotal: z.literal(10),
  checksSkipped: z.array(z.object({ checkId: CheckIdSchema, reason: z.string() })),
  findingCounts: z.record(SeveritySchema, z.number().int().min(0)),
  unrecognized: z.array(z.object({ product: z.string(), version: z.string(), system: z.string() })),
  // Rows that could not be used, and things the result screen must mention.
  skippedRows: z.array(SkippedRowSchema),
  notices: z.array(NoticeSchema),
});
export type ScanSummary = z.infer<typeof ScanSummarySchema>;

export const PreviewResultSchema = z.object({
  summary: ScanSummarySchema,
  topFindings: z.array(FindingSchema).max(5),
  hiddenFindingCount: z.number().int().min(0),
});
export type PreviewResult = z.infer<typeof PreviewResultSchema>;

export const PlannedFindingSchema = FindingSchema.extend({
  effort: EffortSchema,
  wave: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
  order: z.number().int().min(1),
  dependsOn: z.array(z.string()),
});
export type PlannedFinding = z.infer<typeof PlannedFindingSchema>;

/** Demo only: the full report is never produced for real clients by this project. */
export const FullReportSchema = z.object({
  summary: ScanSummarySchema,
  findings: z.array(PlannedFindingSchema),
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
  lifecycleDataDate: IsoDate,
});
export type HealthResponse = z.infer<typeof HealthResponseSchema>;

export const CATEGORY_OF_CHECK: Record<CheckId, Category> = {
  R1: 'platform',
  R2: 'platform',
  R3: 'platform',
  R4: 'platform',
  R5: 'dependencies',
  S1: 'security',
  S2: 'security',
  S3: 'security',
  M1: 'architecture',
  O1: 'delivery',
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
    input: z.string(),
  })).length(CHECK_IDS.length),
  points: z.object({ critical: z.number(), high: z.number(), medium: z.number(), low: z.number(), pass: z.number() }),
  criticalCap: z.number().int(),
  bands: z.array(z.object({ band: BandSchema, min: z.number().int(), label: z.string() })).length(BANDS.length),
});
export type ScoringMethod = z.infer<typeof ScoringMethodSchema>;

/** Precomputed sample data behind every demo screen. */
export const DemoDataSchema = z.object({
  report: FullReportSchema,
  method: ScoringMethodSchema,
});
export type DemoData = z.infer<typeof DemoDataSchema>;
