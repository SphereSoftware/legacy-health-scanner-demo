/**
 * Addresses of the demo pages. Kept free of imports so the build config can use it to write
 * one HTML file per page, so that every deep link returns HTTP 200 on static hosting.
 */
export const PLATFORM_IDS = ['salesforce', 'dynamics365', 'sap', 'netsuite'] as const;
export const CATEGORY_IDS = ['custom-code', 'unused-fields', 'integrations', 'security'] as const;
/** Pages that exist once for each platform, under /<platform>/. */
export const PLATFORM_PAGES = ['score', 'findings', 'preview', 'report'] as const;
/** Pages shared by all platforms. */
export const SHARED_PAGES = ['about', 'privacy'] as const;
/** Addresses of the first demo, before it had platforms. They redirect to the Salesforce sample. */
export const OLD_PAGES = ['score', 'findings', 'preview', 'report'] as const;

export type PlatformId = (typeof PLATFORM_IDS)[number];

/** A finding id such as "C1:sf-api-7-30" as a plain address part: "c1-sf-api-7-30". */
export function findingSlug(id: string): string {
  return id.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

/** Every page path without the leading slash, for the given findings of each platform. */
export function pagePaths(findingIds: Record<PlatformId, string[]>): string[] {
  const paths: string[] = [...SHARED_PAGES];
  for (const platform of PLATFORM_IDS) {
    const slugs = (findingIds[platform] ?? []).map(findingSlug);
    if (new Set(slugs).size !== slugs.length) throw new Error(`Two ${platform} findings share an address.`);
    paths.push(
      platform,
      ...PLATFORM_PAGES.map((p) => `${platform}/${p}`),
      ...CATEGORY_IDS.map((c) => `${platform}/categories/${c}`),
      ...slugs.map((s) => `${platform}/findings/${s}`),
    );
  }
  return paths;
}
