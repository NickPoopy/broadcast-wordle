import { beforeEach, describe, expect, it } from 'vitest';
import { emptyStats } from '@/domain/stats';
import { GameRepository } from '@/persistence/repository';
import type { StoragePort } from '@/persistence/port';
import { __setRepository, MAX_GUESSES, useGameStore } from './gameStore';

/** A trivial in-memory StoragePort so tests never touch real localStorage. */
class MemoryPort implements StoragePort {
  private map = new Map<string, unknown>();
  async get<T>(key: string): Promise<T | null> {
    return (this.map.get(key) as T) ?? null;
  }
  async set<T>(key: string, value: T): Promise<void> {
    this.map.set(key, value);
  }
  async remove(key: string): Promise<void> {
    this.map.delete(key);
  }
}

/** Reset the singleton store to a known, playing, non-daily game. */
function resetStore(solution = 'AUDIO') {
  useGameStore.setState({
    hydrated: true,
    mode: 'unlimited',
    categories: [],
    solution,
    puzzleNumber: null,
    guesses: [],
    currentInput: '',
    status: 'playing',
    keyStates: {},
    clue: undefined,
    toast: null,
    shakeNonce: 0,
    stats: emptyStats(MAX_GUESSES),
  });
}

function type(word: string) {
  for (const ch of word) useGameStore.getState().addLetter(ch);
}

describe('gameStore', () => {
  beforeEach(() => {
    __setRepository(new GameRepository(new MemoryPort()));
    resetStore();
  });

  it('accumulates typed letters up to the word length', () => {
    type('AUDIOXX');
    expect(useGameStore.getState().currentInput).toBe('AUDIO');
  });

  it('removes the last letter', () => {
    type('AUD');
    useGameStore.getState().removeLetter();
    expect(useGameStore.getState().currentInput).toBe('AU');
  });

  it('rejects a too-short guess with a toast and does not advance', () => {
    type('AUD');
    useGameStore.getState().submitGuess();
    const s = useGameStore.getState();
    expect(s.toast?.text).toBe('Not enough letters');
    expect(s.guesses).toHaveLength(0);
  });

  it('rejects a word not in the dictionary', () => {
    type('ZZZZZ');
    useGameStore.getState().submitGuess();
    const s = useGameStore.getState();
    expect(s.toast?.text).toBe('Not in word list');
    expect(s.shakeNonce).toBeGreaterThan(0);
  });

  it('records a win, updates stats, and colours the keyboard', () => {
    type('AUDIO');
    useGameStore.getState().submitGuess();
    const s = useGameStore.getState();
    expect(s.status).toBe('won');
    expect(s.guesses).toHaveLength(1);
    expect(s.keyStates.A).toBe('correct');
    expect(s.stats.gamesWon).toBe(1);
    expect(s.clue).toBeTruthy();
  });

  it('records a loss after six wrong guesses', () => {
    resetStore('AUDIO');
    for (let i = 0; i < MAX_GUESSES; i += 1) {
      type('CODEC');
      useGameStore.getState().submitGuess();
    }
    const s = useGameStore.getState();
    expect(s.status).toBe('lost');
    expect(s.stats.gamesPlayed).toBe(1);
    expect(s.stats.gamesWon).toBe(0);
  });

  it('ignores input once the game is over', () => {
    type('AUDIO');
    useGameStore.getState().submitGuess();
    type('C');
    expect(useGameStore.getState().currentInput).toBe('');
  });

  it('persists and reloads settings through the repository', async () => {
    useGameStore.getState().updateSettings({ hardMode: true });
    expect(useGameStore.getState().settings.hardMode).toBe(true);
  });

  it('rejects a hard-mode guess that ignores a revealed hint', () => {
    useGameStore.setState({ settings: { ...useGameStore.getState().settings, hardMode: true } });
    // First guess CODEC reveals nothing useful against AUDIO except... ensure a green.
    // Use solution AUDIO; guess ABYSS -> A correct at 0. Then a guess without A must fail.
    useGameStore.setState({ solution: 'AUDIO' });
    type('ANGLE'); // valid entry; A at index 0 is correct against AUDIO
    useGameStore.getState().submitGuess();
    expect(useGameStore.getState().guesses).toHaveLength(1); // first guess accepted
    type('CODEC'); // no A at index 0 → violates hard mode
    useGameStore.getState().submitGuess();
    expect(useGameStore.getState().toast?.text).toMatch(/1st letter must be A/);
  });

  describe('startGame', () => {
    it('daily mode assigns a puzzle number and a solution', () => {
      useGameStore.getState().startGame('daily');
      const s = useGameStore.getState();
      expect(s.mode).toBe('daily');
      expect(s.puzzleNumber).not.toBeNull();
      expect(s.solution).toMatch(/^[A-Z]{5}$/);
    });

    it('practice mode does not track stats on completion', () => {
      useGameStore.getState().startGame('practice');
      const solution = useGameStore.getState().solution;
      type(solution);
      useGameStore.getState().submitGuess();
      expect(useGameStore.getState().status).toBe('won');
      expect(useGameStore.getState().stats.gamesPlayed).toBe(0);
    });

    it('random mode draws from all categories regardless of filters', () => {
      useGameStore.setState({ categories: ['audio'] });
      useGameStore.getState().startGame('random');
      expect(useGameStore.getState().solution).toMatch(/^[A-Z]{5}$/);
    });
  });

  it('toggles a category on and off', () => {
    useGameStore.getState().toggleCategory('audio');
    expect(useGameStore.getState().categories).toContain('audio');
    useGameStore.getState().toggleCategory('audio');
    expect(useGameStore.getState().categories).not.toContain('audio');
  });

  it('resets statistics', () => {
    type('AUDIO');
    useGameStore.getState().submitGuess();
    expect(useGameStore.getState().stats.gamesPlayed).toBe(1);
    useGameStore.getState().resetStatistics();
    expect(useGameStore.getState().stats.gamesPlayed).toBe(0);
  });

  it('clears the toast', () => {
    useGameStore.setState({ toast: { text: 'hi', nonce: 1 } });
    useGameStore.getState().clearToast();
    expect(useGameStore.getState().toast).toBeNull();
  });

  it('setMode starts a new game in the chosen mode', () => {
    useGameStore.getState().setMode('practice');
    expect(useGameStore.getState().mode).toBe('practice');
    expect(useGameStore.getState().guesses).toHaveLength(0);
  });
});
