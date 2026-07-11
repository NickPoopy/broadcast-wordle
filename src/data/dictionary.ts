import type { Category, CategoryId, WordEntry } from './dictionaries';
import { ALL_CATEGORIES, CATEGORY_BY_ID } from './dictionaries';
import { COMMON_FIVE_LETTER_WORDS } from './words/commonFive';

/**
 * The Dictionary service.
 *
 * Assembles a playable word pool from a chosen set of categories and word length,
 * and answers the two questions the game asks: *what could the answer be?* and
 * *is this typed word a legal guess?* All construction is done once and cached on
 * the instance, so lookups during play are O(1).
 */
export class Dictionary {
  private readonly entries: readonly WordEntry[];
  private readonly answers: readonly string[];
  private readonly validSet: ReadonlySet<string>;
  private readonly clueByWord: ReadonlyMap<string, string>;

  private constructor(entries: readonly WordEntry[], wordLength: number) {
    // De-duplicate: the same word can legitimately appear in multiple categories
    // (e.g. BLACK, GAINS). First clue wins for the glossary.
    const clueByWord = new Map<string, string>();
    for (const entry of entries) {
      const word = entry.word.toUpperCase();
      if (word.length !== wordLength) continue;
      if (!/^[A-Z]+$/.test(word)) continue;
      if (!clueByWord.has(word)) clueByWord.set(word, entry.clue);
    }

    this.clueByWord = clueByWord;
    this.answers = [...clueByWord.keys()].sort();
    this.entries = entries;

    // Legal guesses = the curated answers PLUS a general English word list of the
    // same length. The common list only widens what may be *typed*; it never adds
    // to the answer pool, so solutions stay broadcast-only.
    const valid = new Set(this.answers);
    for (const word of COMMON_FIVE_LETTER_WORDS) {
      if (word.length === wordLength) valid.add(word);
    }
    this.validSet = valid;
  }

  /**
   * Build a dictionary from selected categories.
   *
   * @param categoryIds The enabled categories. Empty falls back to all categories
   *                    so the player is never left with an unplayable game.
   * @param wordLength  The required word length (default 5).
   */
  static fromCategories(categoryIds: readonly CategoryId[], wordLength = 5): Dictionary {
    const selected: readonly Category[] =
      categoryIds.length > 0
        ? categoryIds.map((id) => CATEGORY_BY_ID.get(id)).filter((c): c is Category => Boolean(c))
        : ALL_CATEGORIES;

    const entries = selected.flatMap((c) => c.entries);
    return new Dictionary(entries, wordLength);
  }

  /** All possible answers for the current selection, sorted. */
  get answerList(): readonly string[] {
    return this.answers;
  }

  /** How many playable answers exist for the current selection. */
  get size(): number {
    return this.answers.length;
  }

  /** All raw entries (may include words filtered out by length). */
  get allEntries(): readonly WordEntry[] {
    return this.entries;
  }

  /** Number of accepted guesses (curated answers + common words of this length). */
  get validGuessCount(): number {
    return this.validSet.size;
  }

  /**
   * Whether a typed word is an acceptable guess.
   *
   * A guess is legal if it is either a curated broadcast term or a common English
   * word of the correct length. Answers, however, are always broadcast terms.
   */
  isValidGuess(word: string): boolean {
    return this.validSet.has(word.toUpperCase());
  }

  /** The glossary clue for a word, if known. */
  clueFor(word: string): string | undefined {
    return this.clueByWord.get(word.toUpperCase());
  }
}
