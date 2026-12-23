import { describe, expect, it } from 'vitest';
import raw from '../src/data/demo-data.json';
import { findingById, findingPath } from '../src/data';
import { findingSlug, pagePaths } from '../src/paths';

const ids = raw.report.findings.map((f) => f.id);

describe('page paths', () => {
  it('turns finding ids into plain address parts', () => {
    expect(findingSlug('R1:dotnetfx:4.5.2')).toBe('r1-dotnetfx-4-5-2');
    expect(findingSlug('R2:windows-server:2008-r2-sp1')).toBe('r2-windows-server-2008-r2-sp1');
    expect(findingPath('S1:app-setting-secret')).toBe('/findings/s1-app-setting-secret');
  });

  it('lists every page once, with only characters that are safe in file names', () => {
    const paths = pagePaths(ids);
    expect(paths).toHaveLength(6 + 5 + ids.length);
    expect(new Set(paths).size).toBe(paths.length);
    for (const p of paths) expect(p).toMatch(/^[a-z0-9/-]+$/);
  });

  it('refuses two findings with the same address', () => {
    expect(() => pagePaths(['A:b', 'a-b'])).toThrow();
  });

  it('finds a finding by its address part or by its raw id', () => {
    const id = ids[0] ?? '';
    expect(findingById(findingSlug(id))?.id).toBe(id);
    expect(findingById(id)?.id).toBe(id);
    expect(findingById('nope')).toBeUndefined();
  });
});
