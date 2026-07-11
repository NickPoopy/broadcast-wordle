import type { EvaluatedGuess, GameState, KeyState, LetterState } from './types';

/**
 * The Broadcast Wordle rules engine.
 *
 * Every function here is pure: given the same inputs it returns the same output
 * and mutates nothing. This is what lets us test the *rules* exhaustively without
 * a browser, and reuse them verbatim on a server for a future multiplayer mode.
 */

/** Order used to resolve conflicts when a key has been scored multiple ways. */
const KEY_PRECEDENCE: Record<LetterState, number> = {
  correct: 3,
  present: 2,
  absent: 1,
};

/**
 * Score a guess against the solution using the canonical Wordle two-pass
 * algorithm, which correctly handles repeated letters.
 *
 * Why two passes? Consider solution `AUDIO` and guess `RADIO`. A naive single
 * pass could mark a duplicated guess letter as `present` even after the
 * solution's only copy has already been consumed by a `correct` match. We first
 * lock in every exact match, decrementing a tally of the remaining solution
 * letters, then hand out `present` only while copies remain.
 *
 * @param guess    The player's guess. Must equal the solution length.
 * @param solution The target word.
 * @returns One {@link LetterState} per position, in order.
 * @throws If the guess length does not match the solution length.
 */
export function evaluateGuess(guess: string, solution: string): LetterState[] {
  const g = guess.toUpperCase();
  const s = solution.toUpperCase();

  if (g.length !== s.length) {
    throw new Error(`Guess length (${g.length}) must equal solution length (${s.length}).`);
  }

  const result: LetterState[] = new Array<LetterState>(g.length).fill('absent');

  // Tally of letters in the solution still available to be matched as 'present'.
  const remaining = new Map<string, number>();
  for (const ch of s) {
    remaining.set(ch, (remaining.get(ch) ?? 0) + 1);
  }

  // Pass 1: exact matches consume a copy from the tally.
  for (let i = 0; i < g.length; i += 1) {
    if (g[i] === s[i]) {
      result[i] = 'correct';
      remaining.set(g[i]!, remaining.get(g[i]!)! - 1);
    }
  }

  // Pass 2: hand out 'present' only while copies remain.
  for (let i = 0; i < g.length; i += 1) {
    if (result[i] === 'correct') continue;
    const count = remaining.get(g[i]!) ?? 0;
    if (count > 0) {
      result[i] = 'present';
      remaining.set(g[i]!, count - 1);
    }
  }

  return result;
}

/**
 * Fold the history of guesses into the best-known state for each letter on the
 * keyboard. A `correct` result always wins over `present`, which wins over
 * `absent`, so a key never visually "downgrades".
 */
export function deriveKeyStates(guesses: readonly EvaluatedGuess[]): Record<string, KeyState> {
  const states: Record<string, KeyState> = {};
  for (const guess of guesses) {
    for (const tile of guess) {
      const current = states[tile.letter];
      if (
        current === undefined ||
        KEY_PRECEDENCE[tile.state] > KEY_PRECEDENCE[current as LetterState]
      ) {
        states[tile.letter] = tile.state;
      }
    }
  }
  return states;
}

/** True when the most recent guess exactly matches the solution. */
export function isWinningGuess(evaluated: readonly LetterState[]): boolean {
  return evaluated.length > 0 && evaluated.every((s) => s === 'correct');
}

/**
 * Apply a submitted guess to a game state and return the *next* immutable state.
 * The engine assumes the guess has already been validated (correct length and a
 * real dictionary word) by the caller — validation is a separate concern.
 */
export function applyGuess(state: GameState, guess: string): GameState {
  if (state.status !== 'playing') return state;

  const scored = evaluateGuess(guess, state.config.solution);
  const evaluated: EvaluatedGuess = scored.map((letterState, i) => ({
    letter: guess.toUpperCase()[i]!,
    state: letterState,
  }));

  const guesses = [...state.guesses, evaluated];
  const won = isWinningGuess(scored);
  const lost = !won && guesses.length >= state.config.maxGuesses;

  return {
    ...state,
    guesses,
    status: won ? 'won' : lost ? 'lost' : 'playing',
  };
}
