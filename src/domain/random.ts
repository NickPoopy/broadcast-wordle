/**
 * Deterministic pseudo-random helpers.
 *
 * The daily puzzle must be identical for every player worldwide on a given date,
 * so it cannot use `Math.random()`. We derive a seed from the calendar date and
 * feed it to a small, well-understood PRNG (mulberry32). Given the same seed it
 * always yields the same sequence — perfect for reproducible puzzles and tests.
 */

/** mulberry32: a fast, seedable 32-bit generator returning floats in [0, 1). */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return function next(): number {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Hash an arbitrary string to a 32-bit integer seed (FNV-1a). */
export function hashSeed(input: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** Deterministically pick one item from a non-empty list using a seed string. */
export function seededPick<T>(items: readonly T[], seed: string): T {
  if (items.length === 0) {
    throw new Error('Cannot pick from an empty list.');
  }
  const rng = mulberry32(hashSeed(seed));
  const index = Math.floor(rng() * items.length);
  return items[index]!;
}
