import { create } from 'zustand';
import type { CategoryId } from '@/data/dictionaries';
import { Dictionary } from '@/data/dictionary';
import { applyGuess, deriveKeyStates } from '@/domain/engine';
import { checkHardMode } from '@/domain/hardMode';
import { getDailySolution, getPuzzleNumber } from '@/domain/daily';
import { seededPick } from '@/domain/random';
import { emptyStats, recordResult, type Statistics } from '@/domain/stats';
import type { EvaluatedGuess, GameState, KeyState } from '@/domain/types';
import { GameRepository, type DailyProgress } from '@/persistence/repository';
import { DEFAULT_SETTINGS, MODES, type GameMode, type Settings } from './modes';

/** Fixed rules for the classic mode. Kept here so a future variant can override. */
export const WORD_LENGTH = 5;
export const MAX_GUESSES = 6;

/**
 * A transient, self-dismissing message (e.g. "Not in word list"). The `nonce`
 * lets the UI re-trigger animations even when the text repeats.
 */
export interface Toast {
  readonly text: string;
  readonly nonce: number;
}

export interface GameStore {
  // --- lifecycle ---
  hydrated: boolean;
  // --- configuration ---
  mode: GameMode;
  settings: Settings;
  categories: readonly CategoryId[];
  // --- current game ---
  solution: string;
  puzzleNumber: number | null;
  guesses: readonly EvaluatedGuess[];
  currentInput: string;
  status: GameState['status'];
  keyStates: Record<string, KeyState>;
  clue: string | undefined;
  toast: Toast | null;
  /** Bumped whenever an invalid guess should shake the active row. */
  shakeNonce: number;
  // --- statistics ---
  stats: Statistics;

  // --- actions ---
  hydrate: () => Promise<void>;
  startGame: (mode?: GameMode) => void;
  setMode: (mode: GameMode) => void;
  addLetter: (letter: string) => void;
  removeLetter: () => void;
  submitGuess: () => void;
  toggleCategory: (id: CategoryId) => void;
  updateSettings: (patch: Partial<Settings>) => void;
  resetStatistics: () => void;
  clearToast: () => void;
}

/** Repository instance; overridable in tests via {@link __setRepository}. */
let repo = new GameRepository();
/** @internal test seam */
export function __setRepository(next: GameRepository): void {
  repo = next;
}

/** Build the dictionary appropriate for a mode + category selection. */
function dictionaryFor(mode: GameMode, categories: readonly CategoryId[]): Dictionary {
  const useAll = MODES[mode].usesAllCategories;
  return Dictionary.fromCategories(useAll ? [] : categories, WORD_LENGTH);
}

/** Recompute derived fields (evaluated rows, key colours, status) from raw guesses. */
function replay(
  solution: string,
  rawGuesses: readonly string[],
): Omit<GameState, 'config'> & {
  keyStates: Record<string, KeyState>;
} {
  let state: GameState = {
    config: { solution, wordLength: WORD_LENGTH, maxGuesses: MAX_GUESSES },
    guesses: [],
    status: 'playing',
  };
  for (const g of rawGuesses) {
    state = applyGuess(state, g);
  }
  return {
    guesses: state.guesses,
    status: state.status,
    keyStates: deriveKeyStates(state.guesses),
  };
}

export const useGameStore = create<GameStore>((set, get) => ({
  hydrated: false,
  mode: 'daily',
  settings: DEFAULT_SETTINGS,
  categories: [],
  solution: '',
  puzzleNumber: null,
  guesses: [],
  currentInput: '',
  status: 'playing',
  keyStates: {},
  clue: undefined,
  toast: null,
  shakeNonce: 0,
  stats: emptyStats(MAX_GUESSES),

  async hydrate() {
    const [settings, stats, categories] = await Promise.all([
      repo.loadSettings(),
      repo.loadStats(),
      repo.loadCategories(),
    ]);
    set({
      settings: settings ?? DEFAULT_SETTINGS,
      stats: stats ?? emptyStats(MAX_GUESSES),
      categories: categories ?? [],
      hydrated: true,
    });
    get().startGame('daily');
  },

  startGame(mode = get().mode) {
    const { categories } = get();
    const dict = dictionaryFor(mode, categories);
    const def = MODES[mode];

    // Guard: an over-filtered selection could leave no answers.
    if (dict.size === 0) {
      set({ toast: { text: 'No words in the selected categories', nonce: Date.now() } });
      return;
    }

    if (def.isDaily) {
      const puzzleNumber = getPuzzleNumber();
      const solution = getDailySolution(dict.answerList, new Date());
      // Restore any in-progress or finished daily game so refreshes are lossless.
      void repo.loadDailyProgress(puzzleNumber).then((progress: DailyProgress | null) => {
        if (progress && progress.puzzleNumber === puzzleNumber) {
          const derived = replay(solution, progress.guesses);
          set({
            guesses: derived.guesses,
            status: derived.status,
            keyStates: derived.keyStates,
            clue: derived.status === 'playing' ? undefined : dict.clueFor(solution),
          });
        }
      });
      set({
        mode,
        solution,
        puzzleNumber,
        guesses: [],
        currentInput: '',
        status: 'playing',
        keyStates: {},
        clue: undefined,
        toast: null,
      });
      return;
    }

    // Non-daily: a fresh random pick each time.
    const solution = seededPick(dict.answerList, `${mode}:${Date.now()}:${Math.random()}`);
    set({
      mode,
      solution,
      puzzleNumber: null,
      guesses: [],
      currentInput: '',
      status: 'playing',
      keyStates: {},
      clue: undefined,
      toast: null,
    });
  },

  setMode(mode) {
    get().startGame(mode);
  },

  addLetter(letter) {
    const { currentInput, status } = get();
    if (status !== 'playing') return;
    if (currentInput.length >= WORD_LENGTH) return;
    if (!/^[a-zA-Z]$/.test(letter)) return;
    set({ currentInput: currentInput + letter.toUpperCase() });
  },

  removeLetter() {
    const { currentInput, status } = get();
    if (status !== 'playing') return;
    set({ currentInput: currentInput.slice(0, -1) });
  },

  submitGuess() {
    const state = get();
    if (state.status !== 'playing') return;

    const guess = state.currentInput.toUpperCase();
    const dict = dictionaryFor(state.mode, state.categories);

    const fail = (text: string) =>
      set({ toast: { text, nonce: Date.now() }, shakeNonce: state.shakeNonce + 1 });

    if (guess.length < WORD_LENGTH) return fail('Not enough letters');
    if (!dict.isValidGuess(guess)) return fail('Not in word list');

    if (state.settings.hardMode) {
      const violation = checkHardMode(guess, state.guesses);
      if (violation) return fail(violation);
    }

    const next = applyGuess(
      {
        config: { solution: state.solution, wordLength: WORD_LENGTH, maxGuesses: MAX_GUESSES },
        guesses: state.guesses,
        status: 'playing',
      },
      guess,
    );

    const finished = next.status !== 'playing';
    set({
      guesses: next.guesses,
      status: next.status,
      currentInput: '',
      keyStates: deriveKeyStates(next.guesses),
      clue: finished ? dict.clueFor(state.solution) : undefined,
      toast: next.status === 'won' ? { text: 'Locked on!', nonce: Date.now() } : null,
    });

    // Persist daily progress on every move so a refresh never loses a game.
    if (MODES[state.mode].isDaily && state.puzzleNumber !== null) {
      void repo.saveDailyProgress({
        puzzleNumber: state.puzzleNumber,
        guesses: next.guesses.map((row) => row.map((t) => t.letter).join('')),
        status: next.status,
      });
    }

    if (finished && MODES[state.mode].tracksStats) {
      const updated = recordResult(get().stats, {
        won: next.status === 'won',
        guessCount: next.guesses.length,
        ...(MODES[state.mode].isDaily && state.puzzleNumber !== null
          ? { puzzleNumber: state.puzzleNumber }
          : {}),
      });
      set({ stats: updated });
      void repo.saveStats(updated);
    }
  },

  toggleCategory(id) {
    const { categories } = get();
    const next = categories.includes(id) ? categories.filter((c) => c !== id) : [...categories, id];
    set({ categories: next });
    void repo.saveCategories(next);
  },

  updateSettings(patch) {
    const next = { ...get().settings, ...patch };
    set({ settings: next });
    void repo.saveSettings(next);
  },

  resetStatistics() {
    const fresh = emptyStats(MAX_GUESSES);
    set({ stats: fresh });
    void repo.saveStats(fresh);
  },

  clearToast() {
    set({ toast: null });
  },
}));
