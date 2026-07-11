import type { EvaluatedGuess } from './types';

/**
 * Hard-mode constraint checking.
 *
 * In hard mode every clue previously revealed must be honoured:
 *  - a `correct` (green) letter must stay in the same position, and
 *  - a `present` (amber) letter must appear somewhere in the new guess.
 *
 * Returns `null` when the guess is legal, or a human-readable reason when not.
 * Pure and position-aware; ordinals are 1-indexed for player-facing messages.
 */
export function checkHardMode(
  guess: string,
  previousGuesses: readonly EvaluatedGuess[],
): string | null {
  const g = guess.toUpperCase();

  for (const prev of previousGuesses) {
    // Greens: position must match.
    for (let i = 0; i < prev.length; i += 1) {
      const tile = prev[i]!;
      if (tile.state === 'correct' && g[i] !== tile.letter) {
        return `${ordinal(i + 1)} letter must be ${tile.letter}`;
      }
    }
    // Ambers: letter must be present somewhere.
    for (const tile of prev) {
      if (tile.state === 'present' && !g.includes(tile.letter)) {
        return `Guess must contain ${tile.letter}`;
      }
    }
  }

  return null;
}

function ordinal(n: number): string {
  const suffixes = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return `${n}${suffixes[(v - 20) % 10] ?? suffixes[v] ?? suffixes[0]}`;
}
