/**
 * Dictionary domain types.
 *
 * A {@link Category} is a self-contained, curated word list for one broadcast
 * discipline. New categories are added simply by creating a file that exports a
 * `Category` and registering it in `index.ts` — no other code changes required.
 */

/** Stable identifiers for the built-in categories. Used as storage keys. */
export type CategoryId =
  | 'broadcast-engineering'
  | 'vision-mixing'
  | 'networking'
  | 'ip-media'
  | 'timing'
  | 'control'
  | 'replay'
  | 'camera'
  | 'audio'
  | 'lighting'
  | 'transmission'
  | 'slang';

/** A single curated entry: the answer plus an engineer-friendly definition. */
export interface WordEntry {
  /** The word itself. Stored upper-case, letters only. */
  readonly word: string;
  /** A short gloss shown after the game ends — doubles as an in-app glossary. */
  readonly clue: string;
}

/** A curated word list for one discipline. */
export interface Category {
  readonly id: CategoryId;
  readonly name: string;
  readonly description: string;
  readonly entries: readonly WordEntry[];
}
