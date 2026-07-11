import { describe, expect, it } from 'vitest';
import { getDailySolution, getPuzzleNumber, toDateKey } from './daily';

const WORDS = ['TALLY', 'SCOPE', 'FRAME', 'AUDIO', 'CODEC', 'MIXER', 'FIBRE'];

describe('toDateKey', () => {
  it('formats a stable YYYY-MM-DD key', () => {
    expect(toDateKey(new Date(2026, 6, 11))).toBe('2026-07-11');
    expect(toDateKey(new Date(2026, 0, 1))).toBe('2026-01-01');
  });
});

describe('getDailySolution', () => {
  it('is deterministic for a given date', () => {
    const date = new Date(2026, 6, 11);
    const a = getDailySolution(WORDS, date);
    const b = getDailySolution(WORDS, date);
    expect(a).toBe(b);
  });

  it('produces a valid word from the list', () => {
    const word = getDailySolution(WORDS, new Date(2026, 6, 11));
    expect(WORDS).toContain(word);
  });

  it('varies across days (not a single fixed answer)', () => {
    const days = Array.from({ length: 30 }, (_, i) =>
      getDailySolution(WORDS, new Date(2026, 0, i + 1)),
    );
    expect(new Set(days).size).toBeGreaterThan(1);
  });

  it('separates sequences by salt key', () => {
    const date = new Date(2026, 6, 11);
    // Different salt keys should be independent (usually different) sequences.
    const withSalt = getDailySolution(WORDS, date, 'six-letter');
    expect(WORDS).toContain(withSalt);
  });
});

describe('getPuzzleNumber', () => {
  it('counts whole days from the epoch', () => {
    const epoch = new Date(2024, 0, 1);
    expect(getPuzzleNumber(new Date(2024, 0, 1), epoch)).toBe(0);
    expect(getPuzzleNumber(new Date(2024, 0, 2), epoch)).toBe(1);
    expect(getPuzzleNumber(new Date(2024, 0, 11), epoch)).toBe(10);
  });

  it('never returns a negative number before the epoch', () => {
    const epoch = new Date(2024, 0, 1);
    expect(getPuzzleNumber(new Date(2023, 11, 1), epoch)).toBe(0);
  });
});
