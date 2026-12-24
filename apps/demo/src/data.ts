import type { Category, DemoData, DemoSample, Platform, PlannedFinding, PreviewResult } from '@lhs/contracts';
import { CATEGORIES, DemoDataSchema, PLATFORMS } from '@lhs/contracts';
import raw from './data/demo-data.json';
import { findingSlug } from './paths';

/**
 * Precomputed sample results for four fictional companies, one per platform.
 * Produced by the scanner itself and committed as JSON; validated on load.
 */
export const demo: DemoData = DemoDataSchema.parse(raw);

export const DEFAULT_PLATFORM: Platform = 'salesforce';

export function isPlatform(id: string | undefined): id is Platform {
  return (PLATFORMS as readonly string[]).includes(id ?? '');
}

export function isCategory(id: string | undefined): id is Category {
  return (CATEGORIES as readonly string[]).includes(id ?? '');
}

export function sampleFor(platform: Platform): DemoSample {
  const s = demo.samples.find((x) => x.platform === platform);
  if (!s) throw new Error(`No sample for ${platform}`);
  return s;
}

/** Findings of one sample, in ranked order. */
export const findingsFor = (platform: Platform): PlannedFinding[] => sampleFor(platform).report.findings;

/** Finds a finding by its address part, or by its raw id. */
export function findingById(platform: Platform, idOrSlug: string): PlannedFinding | undefined {
  return findingsFor(platform).find((f) => findingSlug(f.id) === idOrSlug || f.id === idOrSlug);
}

/** The preview shows the same result limited to five findings. */
export function previewResultFor(platform: Platform): PreviewResult {
  const findings = findingsFor(platform);
  return { summary: sampleFor(platform).report.summary, topFindings: findings.slice(0, 5), hiddenFindingCount: Math.max(0, findings.length - 5) };
}

export const platformPath = (platform: Platform, page = '') => `/${platform}${page ? `/${page}` : ''}`;
export const findingPath = (platform: Platform, id: string) => `/${platform}/findings/${findingSlug(id)}`;
export const categoryPath = (platform: Platform, category: Category) => `/${platform}/categories/${category}`;
