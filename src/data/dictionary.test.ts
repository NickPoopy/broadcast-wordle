import { describe, expect, it } from 'vitest';
import { ALL_CATEGORIES } from './dictionaries';
import { Dictionary } from './dictionary';

describe('curated data integrity', () => {
  it('every default answer is exactly five upper-case letters', () => {
    const dict = Dictionary.fromCategories([], 5);
    for (const word of dict.answerList) {
      expect(word).toMatch(/^[A-Z]{5}$/);
    }
  });

  it('provides a non-empty clue for every entry', () => {
    for (const category of ALL_CATEGORIES) {
      for (const entry of category.entries) {
        expect(entry.clue.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('offers a healthy pool of daily answers (50+)', () => {
    expect(Dictionary.fromCategories([], 5).size).toBeGreaterThanOrEqual(50);
  });
});

describe('Dictionary', () => {
  it('falls back to all categories when none are selected', () => {
    const all = Dictionary.fromCategories([], 5);
    const explicit = Dictionary.fromCategories(['audio'], 5);
    expect(all.size).toBeGreaterThan(explicit.size);
  });

  it('filters strictly by word length', () => {
    const dict = Dictionary.fromCategories([], 5);
    expect(dict.answerList.every((w) => w.length === 5)).toBe(true);
    // No five-letter dictionary should accept a four-letter guess.
    expect(dict.isValidGuess('AXON')).toBe(false);
  });

  it('validates guesses case-insensitively', () => {
    const dict = Dictionary.fromCategories(['audio'], 5);
    expect(dict.isValidGuess('audio')).toBe(true);
    expect(dict.isValidGuess('AUDIO')).toBe(true);
    expect(dict.isValidGuess('zzzzz')).toBe(false);
  });

  it('de-duplicates words shared across categories', () => {
    // BLACK appears in both engineering and camera; it should count once.
    const dict = Dictionary.fromCategories(['broadcast-engineering', 'camera'], 5);
    const blacks = dict.answerList.filter((w) => w === 'BLACK');
    expect(blacks).toHaveLength(1);
  });

  it('exposes clues for known words', () => {
    const dict = Dictionary.fromCategories(['audio'], 5);
    expect(dict.clueFor('AUDIO')).toBeTruthy();
    expect(dict.clueFor('ZZZZZ')).toBeUndefined();
  });

  it('ignores unknown category ids gracefully', () => {
    // @ts-expect-error deliberately passing an invalid id
    const dict = Dictionary.fromCategories(['does-not-exist'], 5);
    expect(dict.size).toBe(0);
  });
});

describe('general English guess list', () => {
  const dict = Dictionary.fromCategories([], 5);

  it('accepts common English words as guesses', () => {
    for (const word of ['VIDEO', 'CRANE', 'HELLO', 'PLANK', 'SLATE', 'ROUND']) {
      expect(dict.isValidGuess(word)).toBe(true);
    }
  });

  it('still rejects non-words of the right length', () => {
    expect(dict.isValidGuess('ZZZZZ')).toBe(false);
    expect(dict.isValidGuess('QWXVK')).toBe(false);
  });

  it('never adds common words to the answer pool', () => {
    // HELLO is a legal guess but must never be a possible solution.
    expect(dict.isValidGuess('HELLO')).toBe(true);
    expect(dict.answerList).not.toContain('HELLO');
  });

  it('accepts far more guesses than there are answers', () => {
    expect(dict.validGuessCount).toBeGreaterThan(dict.size);
    expect(dict.validGuessCount).toBeGreaterThan(300);
  });

  it('accepts every curated answer as a valid guess', () => {
    for (const answer of dict.answerList) {
      expect(dict.isValidGuess(answer)).toBe(true);
    }
  });
});
