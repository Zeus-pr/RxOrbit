import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { masterTerritoryFilterOptions } from './territory-filter.ts';

describe('master territory filter', () => {
  const rows = [
    { id: 'area', name: 'Uptown', level: 'area', parentId: 'wb' },
    { id: 'wb', name: 'Region One', level: 'national', parentId: null },
    { id: 'anamoy', name: 'Uptown North', level: 'headquarter', parentId: 'area' },
    { id: 'patch-a', name: 'Uptown', level: 'territory', parentId: 'anamoy' },
    { id: 'patch-b', name: 'Uptown', level: 'territory', parentId: 'bmch' },
    { id: 'bmch', name: 'Uptown Bmch', level: 'headquarter', parentId: 'area' },
    { id: 'hq', name: 'South Post', level: 'headquarter', parentId: 'wb' },
    { id: 'patch-d', name: 'South Post', level: 'territory', parentId: 'hq' },
  ];

  it('hides patches and keeps the area and headquarters ids', () => {
    const options = masterTerritoryFilterOptions(rows);
    const ids = options.map((o) => o.value);
    assert.deepEqual(ids, ['area', 'anamoy', 'bmch', 'hq', 'wb']);
    assert.equal(options.find((o) => o.value === 'area')?.label, 'Uptown');
    assert.equal(options.find((o) => o.value === 'hq')?.label, 'South Post');
  });

  it('adds the level and parent when two visible rows share a name', () => {
    const options = masterTerritoryFilterOptions([
      { id: 'a1', name: 'Uptown', level: 'area', parentId: 'wb' },
      { id: 'wb', name: 'Region One', level: 'national', parentId: null },
      { id: 'a2', name: 'Uptown', level: 'headquarter', parentId: 'wb' },
    ]);
    const byId = Object.fromEntries(options.map((o) => [o.value, o.label]));
    assert.equal(byId.a1, 'Uptown · area, Region One');
    assert.equal(byId.a2, 'Uptown · HQ, Region One');
  });
});
