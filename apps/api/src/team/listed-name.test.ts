import { describe, expect, it } from 'vitest';
import { listedName } from './listed-name';

describe('listed name', () => {
  it('keeps a current person as their name', () => {
    expect(listedName('Mina Das', 'active', 'Active')).toBe('Mina Das');
    expect(listedName('Mina Das', 'active', null)).toBe('Mina Das');
  });

  it('marks someone who has left, is inactive, or is suspended', () => {
    expect(listedName('Field Manager', 'active', 'Left')).toBe('Field Manager (left)');
    expect(listedName('Field Manager', 'active', 'Inactive')).toBe('Field Manager (inactive)');
    expect(listedName('Field Manager', 'active', 'Suspended')).toBe('Field Manager (suspended)');
    expect(listedName('Field Manager', 'suspended', 'Active')).toBe('Field Manager (suspended)');
  });

  it('prefers left when both say they are gone', () => {
    expect(listedName('Field Manager', 'suspended', 'Left')).toBe('Field Manager (left)');
  });
});
