import { describe, expect, it } from 'vitest';
import { hashSeed, mulberry32, seededPick } from './random';

describe('mulberry32', () => {
  it('is deterministic for a given seed', () => {
    const a = mulberry32(12345);
    const b = mulberry32(12345);
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
  });

  it('returns floats in [0, 1)', () => {
    const rng = mulberry32(999);
    for (let i = 0; i < 100; i += 1) {
      const v = rng();
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(1);
    }
  });

  it('produces different sequences for different seeds', () => {
    expect(mulberry32(1)()).not.toBe(mulberry32(2)());
  });
});

describe('hashSeed', () => {
  it('is stable for the same input', () => {
    expect(hashSeed('audio')).toBe(hashSeed('audio'));
  });

  it('differs for different inputs', () => {
    expect(hashSeed('audio')).not.toBe(hashSeed('video'));
  });
});

describe('seededPick', () => {
  it('returns a member of the list', () => {
    const items = ['A', 'B', 'C', 'D'];
    expect(items).toContain(seededPick(items, 'key'));
  });

  it('is deterministic for the same seed', () => {
    const items = ['A', 'B', 'C', 'D', 'E'];
    expect(seededPick(items, 'x')).toBe(seededPick(items, 'x'));
  });

  it('throws on an empty list', () => {
    expect(() => seededPick([], 'x')).toThrow();
  });
});
