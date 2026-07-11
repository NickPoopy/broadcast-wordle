import { describe, expect, it } from 'vitest';
import { applyGuess, deriveKeyStates, evaluateGuess, isWinningGuess } from './engine';
import type { EvaluatedGuess, GameState } from './types';

describe('evaluateGuess', () => {
  it('marks every letter correct for an exact match', () => {
    expect(evaluateGuess('AUDIO', 'AUDIO')).toEqual([
      'correct',
      'correct',
      'correct',
      'correct',
      'correct',
    ]);
  });

  it('marks letters absent when none appear', () => {
    expect(evaluateGuess('FGHKM', 'AUDIO')).toEqual([
      'absent',
      'absent',
      'absent',
      'absent',
      'absent',
    ]);
  });

  it('distinguishes present from correct by position', () => {
    // AUDIO = A0 U1 D2 I3 O4 ; RADIO = R0 A1 D2 I3 O4
    expect(evaluateGuess('RADIO', 'AUDIO')).toEqual([
      'absent', // R — not in AUDIO
      'present', // A — in AUDIO but not at index 1
      'correct', // D — matches index 2
      'correct', // I — matches index 3
      'correct', // O — matches index 4
    ]);
  });

  it('is case-insensitive', () => {
    expect(evaluateGuess('audio', 'AUDIO')).toEqual(evaluateGuess('AUDIO', 'audio'));
  });

  describe('duplicate-letter handling (the classic edge case)', () => {
    it('handles two guess copies against two solution copies (one aligned)', () => {
      // ABBEY = A0 B1 B2 E3 Y4 ; BABES = B0 A1 B2 E3 S4
      // index2 B and index3 E align (correct); one B remains for index0 (present).
      expect(evaluateGuess('BABES', 'ABBEY')).toEqual([
        'present', // B — a copy remains after the aligned B is consumed
        'present', // A — present, wrong place
        'correct', // B — aligned
        'correct', // E — aligned
        'absent', // S — not in ABBEY
      ]);
    });

    it('marks a duplicated guess letter absent once the solution copy is used', () => {
      // Solution ROUTE (one O). Guess FLOOD: two O's.
      // index2 O is correct (ROUTE index2 is U — no). ROUTE: R0 O1 U2 T3 E4.
      // FLOOD: F0 L1 O2 O3 D4. Neither O aligns. Only one O in solution.
      const result = evaluateGuess('FLOOD', 'ROUTE');
      const oStates = [result[2], result[3]];
      // Exactly one of the two O's should be present, the other absent.
      expect(oStates.filter((s) => s === 'present')).toHaveLength(1);
      expect(oStates.filter((s) => s === 'absent')).toHaveLength(1);
    });

    it('prefers correct over present when consuming duplicates', () => {
      // Solution LEVEL (two L, two E). Guess LLAMA.
      // index0 L correct; index1 L: only... LEVEL has L at 0 and 4. one L consumed
      // by the correct match, one remains -> index1 L present.
      const result = evaluateGuess('LLAMA', 'LEVEL');
      expect(result[0]).toBe('correct');
      expect(result[1]).toBe('present');
    });
  });

  it('throws when guess length differs from solution length', () => {
    expect(() => evaluateGuess('ABCD', 'ABCDE')).toThrow();
  });
});

describe('isWinningGuess', () => {
  it('is true only when all correct', () => {
    expect(isWinningGuess(['correct', 'correct', 'correct'])).toBe(true);
    expect(isWinningGuess(['correct', 'present', 'correct'])).toBe(false);
    expect(isWinningGuess([])).toBe(false);
  });
});

describe('deriveKeyStates', () => {
  it('upgrades a key but never downgrades it', () => {
    const guesses: EvaluatedGuess[] = [
      [{ letter: 'A', state: 'present' }],
      [{ letter: 'A', state: 'correct' }],
      [{ letter: 'A', state: 'absent' }],
    ];
    expect(deriveKeyStates(guesses).A).toBe('correct');
  });

  it('leaves untouched letters undefined', () => {
    const guesses: EvaluatedGuess[] = [[{ letter: 'A', state: 'absent' }]];
    expect(deriveKeyStates(guesses).Z).toBeUndefined();
  });
});

describe('applyGuess', () => {
  const base: GameState = {
    config: { solution: 'AUDIO', wordLength: 5, maxGuesses: 6 },
    guesses: [],
    status: 'playing',
  };

  it('transitions to won on a correct guess', () => {
    const next = applyGuess(base, 'AUDIO');
    expect(next.status).toBe('won');
    expect(next.guesses).toHaveLength(1);
  });

  it('transitions to lost after the final wrong guess', () => {
    let state: GameState = { ...base, config: { ...base.config, maxGuesses: 2 } };
    state = applyGuess(state, 'CODEC');
    expect(state.status).toBe('playing');
    state = applyGuess(state, 'MIXER');
    expect(state.status).toBe('lost');
  });

  it('is a no-op once the game is over', () => {
    const won = applyGuess(base, 'AUDIO');
    const after = applyGuess(won, 'CODEC');
    expect(after).toBe(won);
  });

  it('does not mutate the input state', () => {
    const snapshot = JSON.stringify(base);
    applyGuess(base, 'CODEC');
    expect(JSON.stringify(base)).toBe(snapshot);
  });
});
