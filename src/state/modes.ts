import type { CategoryId } from '@/data/dictionaries';

/**
 * Game modes.
 *
 * Each mode is described declaratively so the store and UI can reason about
 * behaviour (does it track stats? is it the shared daily puzzle?) without
 * scattered `if (mode === ...)` branches.
 */
export type GameMode = 'daily' | 'unlimited' | 'random' | 'practice';

export interface ModeDefinition {
  readonly id: GameMode;
  readonly name: string;
  readonly description: string;
  /** Whether results feed the statistics/streaks record. */
  readonly tracksStats: boolean;
  /** Whether the solution is the shared, date-seeded daily puzzle. */
  readonly isDaily: boolean;
  /** Whether the mode ignores category selection and draws from everything. */
  readonly usesAllCategories: boolean;
}

export const MODES: Record<GameMode, ModeDefinition> = {
  daily: {
    id: 'daily',
    name: 'Daily',
    description: 'One shared puzzle per day. Builds your streak.',
    tracksStats: true,
    isDaily: true,
    usesAllCategories: false,
  },
  unlimited: {
    id: 'unlimited',
    name: 'Unlimited',
    description: 'Endless puzzles from your chosen categories. Counts towards stats.',
    tracksStats: true,
    isDaily: false,
    usesAllCategories: false,
  },
  random: {
    id: 'random',
    name: 'Random',
    description: 'Surprise me — draws from every category regardless of filters.',
    tracksStats: true,
    isDaily: false,
    usesAllCategories: true,
  },
  practice: {
    id: 'practice',
    name: 'Practice',
    description: 'Warm up with no pressure. Nothing is recorded.',
    tracksStats: false,
    isDaily: false,
    usesAllCategories: false,
  },
};

export const MODE_LIST: readonly ModeDefinition[] = Object.values(MODES);

/** Colour-vision and contrast presets. */
export type ColorMode = 'standard' | 'high-contrast' | 'colourblind';

export interface Settings {
  readonly colorMode: ColorMode;
  /** Hard mode: revealed hints must be reused in subsequent guesses. */
  readonly hardMode: boolean;
  /** Play subtle UI sound effects. */
  readonly sound: boolean;
  /** Respect the OS "reduce motion" preference by disabling tile animations. */
  readonly reducedMotion: boolean;
}

export const DEFAULT_SETTINGS: Settings = {
  colorMode: 'standard',
  hardMode: false,
  sound: false,
  reducedMotion: false,
};

/** Default enabled categories — everything, so the game is rich out of the box. */
export const DEFAULT_CATEGORIES: readonly CategoryId[] = [];
