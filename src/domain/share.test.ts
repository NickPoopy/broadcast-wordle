import { describe, expect, it } from 'vitest';
import { buildShareText } from './share';
import type { EvaluatedGuess } from './types';

const guesses: EvaluatedGuess[] = [
  [
    { letter: 'C', state: 'absent' },
    { letter: 'O', state: 'present' },
    { letter: 'D', state: 'absent' },
    { letter: 'E', state: 'absent' },
    { letter: 'C', state: 'absent' },
  ],
  [
    { letter: 'A', state: 'correct' },
    { letter: 'U', state: 'correct' },
    { letter: 'D', state: 'correct' },
    { letter: 'I', state: 'correct' },
    { letter: 'O', state: 'correct' },
  ],
];

describe('buildShareText', () => {
  it('renders a spoiler-free emoji grid with score header', () => {
    const text = buildShareText(guesses, {
      title: 'Broadcast Wordle',
      label: '#42',
      maxGuesses: 6,
      won: true,
    });
    expect(text).toContain('Broadcast Wordle #42 2/6');
    expect(text).toContain('⬛🟨⬛⬛⬛');
    expect(text).toContain('🟩🟩🟩🟩🟩');
    expect(text).not.toMatch(/[A-Z]{5}/); // no letters leaked
  });

  it('marks a loss with X out of max', () => {
    const text = buildShareText(guesses, { title: 'BW', label: '#1', maxGuesses: 6, won: false });
    expect(text).toContain('X/6');
  });

  it('uses the colourblind palette when requested', () => {
    const text = buildShareText(guesses, {
      title: 'BW',
      label: '#1',
      maxGuesses: 6,
      won: true,
      colourblind: true,
    });
    expect(text).toContain('🟦'); // blue instead of green
    expect(text).toContain('🟧'); // orange instead of yellow
  });
});
