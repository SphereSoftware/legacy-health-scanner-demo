export type LinkSource = 'demo' | 'preview';

const UTM: Record<LinkSource, Record<string, string>> = {
  demo: { utm_source: 'github', utm_medium: 'demo', utm_campaign: 'legacy-health-scanner' },
  preview: { utm_source: 'preview', utm_medium: 'app', utm_campaign: 'legacy-health-scanner' },
};

/**
 * Adds the campaign parameters to a link, before any #fragment.
 * Only these fixed values are added: never a score, system name or scan detail.
 */
export function withUtm(url: string, source: LinkSource): string {
  const hashAt = url.indexOf('#');
  const base = hashAt >= 0 ? url.slice(0, hashAt) : url;
  const hash = hashAt >= 0 ? url.slice(hashAt) : '';
  const [path, query = ''] = base.split('?', 2) as [string, string?];
  const params = new URLSearchParams(query);
  for (const [k, v] of Object.entries(UTM[source])) params.set(k, v);
  return `${path}?${params.toString()}${hash}`;
}
