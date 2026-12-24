import type { Platform } from '@lhs/contracts';

export type LinkSource = 'demo' | 'preview';
/** What the person asked for: access to the preview, or the full report. */
export type LinkIntent = 'access' | 'report';

export const TOOL_ID = 'legacy-health-scanner';

const UTM: Record<LinkSource, Record<string, string>> = {
  demo: { utm_source: 'github', utm_medium: 'demo', utm_campaign: TOOL_ID },
  preview: { utm_source: 'preview', utm_medium: 'app', utm_campaign: TOOL_ID },
};

function addParams(url: string, params: Record<string, string>): string {
  const hashAt = url.indexOf('#');
  const base = hashAt >= 0 ? url.slice(0, hashAt) : url;
  const hash = hashAt >= 0 ? url.slice(hashAt) : '';
  const [path, query = ''] = base.split('?', 2) as [string, string?];
  const search = new URLSearchParams(query);
  for (const [k, v] of Object.entries(params)) search.set(k, v);
  return `${path}?${search.toString()}${hash}`;
}

/**
 * Adds the campaign parameters to a link, before any #fragment.
 * Only these fixed values are added: never a score, system name or scan detail.
 */
export function withUtm(url: string, source: LinkSource): string {
  return addParams(url, UTM[source]);
}

/**
 * A link to the request form that names this tool and what was asked for, so the form can
 * preselect it and the request reaches Sphere with the tool attached. The platform is the one
 * chosen in the demo or the preview; nothing from a scan is ever added.
 */
export function requestLink(url: string, source: LinkSource, intent: LinkIntent, platform?: Platform): string {
  return addParams(url, {
    tool: TOOL_ID,
    intent,
    ...(platform ? { platform } : {}),
    ...UTM[source],
    utm_content: intent,
  });
}
