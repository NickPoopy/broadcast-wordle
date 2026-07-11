import { seededPick } from './random';

/**
 * Daily-puzzle helpers.
 *
 * The daily solution is a pure function of the calendar date (in the player's
 * local timezone) and the active word list. This means no server is required for
 * everyone to share "today's word", and the whole thing is deterministic and
 * testable.
 */

/** Format a Date as a stable `YYYY-MM-DD` key in local time. */
export function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Pick the solution for a given day from a word list.
 *
 * @param words   The candidate solutions (already filtered to the desired length).
 * @param date    The day to generate for. Defaults to now.
 * @param saltKey Optional namespace so different dictionaries/difficulties get
 *                independent daily sequences on the same date.
 */
export function getDailySolution(
  words: readonly string[],
  date: Date = new Date(),
  saltKey = '',
): string {
  return seededPick(words, `${saltKey}:${toDateKey(date)}`);
}

/** A stable numeric puzzle number, counting days since the game's epoch. */
export function getPuzzleNumber(date: Date = new Date(), epoch = new Date(2024, 0, 1)): number {
  const msPerDay = 24 * 60 * 60 * 1000;
  const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  return Math.max(0, Math.floor((startOfDay(date) - startOfDay(epoch)) / msPerDay));
}
