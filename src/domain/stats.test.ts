import { describe, expect, it } from 'vitest';
import { emptyStats, recordResult, winPercentage } from './stats';

describe('emptyStats', () => {
  it('sizes the guess distribution to the guess limit', () => {
    expect(emptyStats(6).guessDistribution).toHaveLength(6);
    expect(emptyStats(6).guessDistribution.every((n) => n === 0)).toBe(true);
  });
});

describe('winPercentage', () => {
  it('is 0 with no games played', () => {
    expect(winPercentage(emptyStats())).toBe(0);
  });

  it('rounds to the nearest percent', () => {
    const stats = { ...emptyStats(), gamesPlayed: 3, gamesWon: 2 };
    expect(winPercentage(stats)).toBe(67);
  });
});

describe('recordResult', () => {
  it('increments played and won on a win', () => {
    const s = recordResult(emptyStats(), { won: true, guessCount: 3 });
    expect(s.gamesPlayed).toBe(1);
    expect(s.gamesWon).toBe(1);
    expect(s.guessDistribution[2]).toBe(1); // 3rd guess → index 2
  });

  it('resets the streak on a loss', () => {
    let s = recordResult(emptyStats(), { won: true, guessCount: 2 });
    s = recordResult(s, { won: false, guessCount: 6 });
    expect(s.currentStreak).toBe(0);
    expect(s.gamesWon).toBe(1);
  });

  it('tracks the best streak even after it resets', () => {
    let s = emptyStats();
    s = recordResult(s, { won: true, guessCount: 2 });
    s = recordResult(s, { won: true, guessCount: 3 });
    s = recordResult(s, { won: false, guessCount: 6 });
    expect(s.currentStreak).toBe(0);
    expect(s.maxStreak).toBe(2);
  });

  describe('daily streak continuity', () => {
    it('extends only for consecutive daily puzzles', () => {
      let s = recordResult(emptyStats(), { won: true, guessCount: 3, puzzleNumber: 10 });
      s = recordResult(s, { won: true, guessCount: 4, puzzleNumber: 11 });
      expect(s.currentStreak).toBe(2);
    });

    it('resets to 1 when a daily puzzle is skipped', () => {
      let s = recordResult(emptyStats(), { won: true, guessCount: 3, puzzleNumber: 10 });
      s = recordResult(s, { won: true, guessCount: 4, puzzleNumber: 13 }); // gap
      expect(s.currentStreak).toBe(1);
    });

    it('does not touch lastDailyPuzzle for non-daily games', () => {
      let s = recordResult(emptyStats(), { won: true, guessCount: 3, puzzleNumber: 5 });
      s = recordResult(s, { won: true, guessCount: 2 }); // unlimited, no puzzleNumber
      expect(s.lastDailyPuzzle).toBe(5);
    });
  });

  it('caps the distribution index at the last bucket', () => {
    const s = recordResult(emptyStats(6), { won: true, guessCount: 6 });
    expect(s.guessDistribution[5]).toBe(1);
  });
});
