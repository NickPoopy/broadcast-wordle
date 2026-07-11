import { describe, expect, it } from 'vitest';
import { COMMON_FIVE_LETTER_WORDS } from './commonFive';

describe('COMMON_FIVE_LETTER_WORDS', () => {
  it('contains only upper-case five-letter words', () => {
    for (const word of COMMON_FIVE_LETTER_WORDS) {
      expect(word).toMatch(/^[A-Z]{5}$/);
    }
  });

  it('has no duplicates', () => {
    expect(new Set(COMMON_FIVE_LETTER_WORDS).size).toBe(COMMON_FIVE_LETTER_WORDS.length);
  });

  it('is sorted', () => {
    const sorted = [...COMMON_FIVE_LETTER_WORDS].sort();
    expect(COMMON_FIVE_LETTER_WORDS).toEqual(sorted);
  });

  it('provides a substantial starter set', () => {
    expect(COMMON_FIVE_LETTER_WORDS.length).toBeGreaterThan(300);
  });
});
