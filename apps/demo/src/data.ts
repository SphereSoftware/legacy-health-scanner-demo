import type { Category, DemoData, PlannedFinding, PreviewResult } from '@lhs/contracts';
import { CATEGORIES, DemoDataSchema } from '@lhs/contracts';
import raw from './data/demo-data.json';
import { findingSlug } from './paths';

/**
 * Precomputed sample results for the fictional company Harborline Supplies.
 * Produced by the scanner itself and committed as JSON; validated on load.
 */
export const demo: DemoData = DemoDataSchema.parse(raw);
export const report = demo.report;
export const summary = report.summary;

/** Findings in ranked order. */
export const findings: PlannedFinding[] = report.findings;

/** Finds a finding by its address part, or by its raw id so older links keep working. */
export function findingById(idOrSlug: string): PlannedFinding | undefined {
  return findings.find((f) => findingSlug(f.id) === idOrSlug || f.id === idOrSlug);
}

export function isCategory(id: string | undefined): id is Category {
  return (CATEGORIES as readonly string[]).includes(id ?? '');
}

/** The preview shows the same result limited to five findings. */
export const previewResult: PreviewResult = {
  summary,
  topFindings: findings.slice(0, 5),
  hiddenFindingCount: Math.max(0, findings.length - 5),
};

export const systems: string[] = [...new Set(findings.flatMap((f) => f.affectedSystems))].sort();

export const findingPath = (id: string) => `/findings/${findingSlug(id)}`;
