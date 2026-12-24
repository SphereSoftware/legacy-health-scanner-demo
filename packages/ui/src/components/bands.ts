import type { Band } from '@lhs/contracts';

/** Lowest score of each band, best first. The same floors the scanner uses; also delivered in the scoring method. */
export const BAND_FLOORS: { band: Band; min: number }[] = [
  { band: 'healthy', min: 80 },
  { band: 'needs-attention', min: 60 },
  { band: 'at-risk', min: 40 },
  { band: 'critical', min: 0 },
];

export function bandOf(score: number): Band {
  return BAND_FLOORS.find((b) => score >= b.min)?.band ?? 'critical';
}

/** Class names per band. Text uses the ink color; fills are for graphics only. */
export const BAND_STYLE: Record<Band, { fill: string; svgFill: string; stroke: string; ink: string; tint: string; border: string }> = {
  critical: { fill: 'bg-band-critical', svgFill: 'fill-band-critical', stroke: 'stroke-band-critical', ink: 'text-band-critical-ink', tint: 'bg-band-critical-tint', border: 'border-band-critical' },
  'at-risk': { fill: 'bg-band-at-risk', svgFill: 'fill-band-at-risk', stroke: 'stroke-band-at-risk', ink: 'text-band-at-risk-ink', tint: 'bg-band-at-risk-tint', border: 'border-band-at-risk' },
  'needs-attention': { fill: 'bg-band-needs-attention', svgFill: 'fill-band-needs-attention', stroke: 'stroke-band-needs-attention', ink: 'text-band-needs-attention-ink', tint: 'bg-band-needs-attention-tint', border: 'border-band-needs-attention' },
  healthy: { fill: 'bg-band-healthy', svgFill: 'fill-band-healthy', stroke: 'stroke-band-healthy', ink: 'text-band-healthy-ink', tint: 'bg-band-healthy-tint', border: 'border-band-healthy' },
};

/** What each band means, in a sentence. */
export const BAND_MEANING: Record<Band, string> = {
  healthy: 'Few problems. Keep it that way with each release.',
  'needs-attention': 'Some customizations and connections need work before the next upgrade.',
  'at-risk': 'Problems that will slow or block an upgrade or a migration if left alone.',
  critical: 'Retired features or exposed data that need action now.',
};
