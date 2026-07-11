import type { CategoryId } from '@/data/dictionaries';
import type { Statistics } from '@/domain/stats';
import type { Settings } from '@/state/modes';
import { LocalStorageAdapter } from './localStorageAdapter';
import type { StoragePort } from './port';

/**
 * Typed façade over the {@link StoragePort} for the specific things this game
 * persists. Centralising keys and shapes here keeps storage concerns out of the
 * store and gives us one place to add schema versioning/migrations later.
 */

const KEYS = {
  settings: 'settings',
  stats: 'stats',
  categories: 'categories',
  dailyProgress: (puzzleNumber: number) => `daily:${puzzleNumber}`,
} as const;

/** Persisted snapshot of an in-progress or completed daily game. */
export interface DailyProgress {
  readonly puzzleNumber: number;
  readonly guesses: readonly string[];
  readonly status: 'playing' | 'won' | 'lost';
}

export class GameRepository {
  constructor(private readonly storage: StoragePort = new LocalStorageAdapter()) {}

  loadSettings(): Promise<Settings | null> {
    return this.storage.get<Settings>(KEYS.settings);
  }
  saveSettings(settings: Settings): Promise<void> {
    return this.storage.set(KEYS.settings, settings);
  }

  loadStats(): Promise<Statistics | null> {
    return this.storage.get<Statistics>(KEYS.stats);
  }
  saveStats(stats: Statistics): Promise<void> {
    return this.storage.set(KEYS.stats, stats);
  }

  loadCategories(): Promise<CategoryId[] | null> {
    return this.storage.get<CategoryId[]>(KEYS.categories);
  }
  saveCategories(categories: readonly CategoryId[]): Promise<void> {
    return this.storage.set(KEYS.categories, categories);
  }

  loadDailyProgress(puzzleNumber: number): Promise<DailyProgress | null> {
    return this.storage.get<DailyProgress>(KEYS.dailyProgress(puzzleNumber));
  }
  saveDailyProgress(progress: DailyProgress): Promise<void> {
    return this.storage.set(KEYS.dailyProgress(progress.puzzleNumber), progress);
  }
}
