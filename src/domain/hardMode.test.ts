import { describe, expect, it } from 'vitest';
import { checkHardMode } from './hardMode';
import type { EvaluatedGuess } from './types';

const row = (spec: Array<[string, EvaluatedGuess[number]['state']]>): EvaluatedGuess =>
  spec.map(([letter, state]) => ({ letter, state }));

describe('checkHardMode', () => {
  it('passes when there are no prior guesses', () => {
    expect(checkHardMode('AUDIO', [])).toBeNull();
  });

  it('requires a revealed correct letter to stay in place', () => {
    // Prior: A?correct at index 0.
    const prev = [
      row([
        ['A', 'correct'],
        ['U', 'absent'],
        ['D', 'absent'],
        ['I', 'absent'],
        ['O', 'absent'],
      ]),
    ];
    expect(checkHardMode('OTHER', prev)).toMatch(/1st letter must be A/);
    expect(checkHardMode('APPLE', prev)).toBeNull();
  });

  it('requires a present letter to appear somewhere', () => {
    const prev = [
      row([
        ['R', 'absent'],
        ['A', 'present'],
        ['D', 'absent'],
        ['I', 'absent'],
        ['O', 'absent'],
      ]),
    ];
    expect(checkHardMode('FLUKE', prev)).toMatch(/must contain A/);
    expect(checkHardMode('PLANK', prev)).toBeNull();
  });
});
