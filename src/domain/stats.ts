/**
 * Player statistics — pure functions over an immutable {@link Statistics} record.
 *
 * Streak handling is subtle for a *daily* game: a win only extends the streak if
 * it is the puzzle immediately following the last one played. Unlimited/practice
 * results are recorded but never affect the daily streak (the caller decides
 * whether to pass a `puzzleNumber`).
 */

export interface Statistics {
  readonly gamesPlayed: number;
  readonly gamesWon: number;
  readonly currentStreak: number;
  readonly maxStreak: number;
  /** Wins bucketed by the guess number that won (1-indexed → index 0..n-1). */
  readonly guessDistribution: readonly number[];
  /** Puzzle number of the last *daily* game recorded, for streak continuity. */
  readonly lastDailyPuzzle: number | null;
}

/** A fresh statistics record sized to the guess limit. */
export function emptyStats(maxGuesses = 6): Statistics {
  return {
    gamesPlayed: 0,
    gamesWon: 0,
    currentStreak: 0,
    maxStreak: 0,
    guessDistribution: new Array<number>(maxGuesses).fill(0),
    lastDailyPuzzle: null,
  };
}

export interface GameResult {
  readonly won: boolean;
  /** Number of guesses used (only meaningful when `won`). */
  readonly guessCount: number;
  /**
   * For daily games, the puzzle number so streak continuity can be evaluated.
   * Omit for non-daily modes to leave the daily streak untouched.
   */
  readonly puzzleNumber?: number;
}

/** Derived win percentage, rounded, guarding against divide-by-zero. */
export function winPercentage(stats: Statistics): number {
  if (stats.gamesPlayed === 0) return 0;
  return Math.round((stats.gamesWon / stats.gamesPlayed) * 100);
}

/**
 * Fold a completed game into the statistics, returning a new record.
 */
export function recordResult(stats: Statistics, result: GameResult): Statistics {
  const isDaily = result.puzzleNumber !== undefined;
  const consecutive =
    isDaily &&
    (stats.lastDailyPuzzle === null || result.puzzleNumber === stats.lastDailyPuzzle + 1);

  let currentStreak: number;
  if (result.won) {
    // Non-daily wins simply extend the running streak; daily wins must be
    // consecutive, otherwise the streak resets to 1.
    currentStreak = !isDaily || consecutive ? stats.currentStreak + 1 : 1;
  } else {
    currentStreak = 0;
  }

  const guessDistribution = [...stats.guessDistribution];
  if (result.won) {
    const idx = Math.min(result.guessCount, guessDistribution.length) - 1;
    if (idx >= 0) guessDistribution[idx] = (guessDistribution[idx] ?? 0) + 1;
  }

  return {
    gamesPlayed: stats.gamesPlayed + 1,
    gamesWon: stats.gamesWon + (result.won ? 1 : 0),
    currentStreak,
    maxStreak: Math.max(stats.maxStreak, currentStreak),
    guessDistribution,
    lastDailyPuzzle: isDaily ? result.puzzleNumber! : stats.lastDailyPuzzle,
  };
}
