/**
 * Addresses of the demo pages. Kept free of imports so the build config can use it to write
 * one HTML file per page, so that every deep link returns HTTP 200 on static hosting.
 */
export const CATEGORY_IDS = ['platform', 'dependencies', 'security', 'architecture', 'delivery'] as const;
export const STATIC_PATHS = ['score', 'findings', 'preview', 'report', 'about', 'privacy'] as const;

/** A finding id such as "R1:dotnetfx:4.5.2" as a plain address part: "r1-dotnetfx-4-5-2". */
export function findingSlug(id: string): string {
  return id.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

/** Every page path without the leading slash, for the given finding ids. */
export function pagePaths(findingIds: string[]): string[] {
  const slugs = findingIds.map(findingSlug);
  if (new Set(slugs).size !== slugs.length) throw new Error('Two findings share an address.');
  return [...STATIC_PATHS, ...CATEGORY_IDS.map((c) => `categories/${c}`), ...slugs.map((s) => `findings/${s}`)];
}
