import { describe, expect, it } from 'vitest';
import { CATEGORIES, PLATFORMS } from '@lhs/contracts';
import { findingById, findingPath, findingsFor } from '../src/data';
import type { PlatformId } from '../src/paths';
import { CATEGORY_IDS, PLATFORM_IDS, findingSlug, pagePaths } from '../src/paths';

const ids = Object.fromEntries(PLATFORMS.map((p) => [p, findingsFor(p).map((f) => f.id)])) as Record<PlatformId, string[]>;

describe('page paths', () => {
  it('match the platforms and categories of the contracts', () => {
    expect([...PLATFORM_IDS]).toEqual([...PLATFORMS]);
    expect([...CATEGORY_IDS]).toEqual([...CATEGORIES]);
  });

  it('turn finding ids into plain address parts', () => {
    expect(findingSlug('C1:sf-api-7-30')).toBe('c1-sf-api-7-30');
    expect(findingPath('sap', 'I2:rfc-destination-tcp-ip')).toBe('/sap/findings/i2-rfc-destination-tcp-ip');
  });

  it('list every page once, with only characters that are safe in file names', () => {
    const paths = pagePaths(ids);
    const findings = Object.values(ids).flat().length;
    expect(paths).toHaveLength(2 + 4 * (1 + 4 + 4) + findings);
    expect(new Set(paths).size).toBe(paths.length);
    for (const p of paths) expect(p).toMatch(/^[a-z0-9/-]+$/);
  });

  it('refuse two findings with the same address', () => {
    expect(() => pagePaths({ ...ids, sap: ['A:b', 'a-b'] })).toThrow();
  });

  it('find a finding by its address part or by its raw id, only within its platform', () => {
    const id = ids.sap[0] ?? '';
    expect(findingById('sap', findingSlug(id))?.id).toBe(id);
    expect(findingById('sap', id)?.id).toBe(id);
    expect(findingById('netsuite', 'I1:sap-pi-7-3x-7-40')).toBeUndefined();
  });
});
