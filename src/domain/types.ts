/**
 * Core domain types for Broadcast Wordle.
 *
 * This module is intentionally free of any framework (React, DOM) or storage
 * concern. It describes the *rules of the game* and nothing else, which keeps it
 * trivially unit-testable and reusable across a future server implementation.
 */

/** The evaluated status of a single letter within a submitted guess. */
export type LetterState =
  | 'correct' // right letter, right position
  | 'present' // right letter, wrong position
  | 'absent'; // letter not in the solution (accounting for duplicates)

/** State used by the on-screen keyboard, which additionally has an untouched key. */
export type KeyState = LetterState | 'unused';

/** A single evaluated tile: the letter the player typed and how it scored. */
export interface EvaluatedTile {
  readonly letter: string;
  readonly state: LetterState;
}

/** A fully evaluated guess row. */
export type EvaluatedGuess = readonly EvaluatedTile[];

/** Lifecycle of a single game. */
export type GameStatus = 'playing' | 'won' | 'lost';

/** Immutable configuration for a single game session. */
export interface GameConfig {
  /** The word the player is trying to find, upper-cased, no diacritics. */
  readonly solution: string;
  /** Word length (Wordle default is 5, but the engine is length-agnostic). */
  readonly wordLength: number;
  /** Number of guesses allowed. */
  readonly maxGuesses: number;
}

/** The observable state of a game at a point in time. */
export interface GameState {
  readonly config: GameConfig;
  readonly guesses: readonly EvaluatedGuess[];
  readonly status: GameStatus;
}
