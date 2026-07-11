import { useState } from 'react';
import { buildShareText } from '@/domain/share';
import type { EvaluatedGuess, GameStatus } from '@/domain/types';
import { cn } from '@/lib/cn';

export interface ResultBannerProps {
  status: GameStatus;
  solution: string;
  clue: string | undefined;
  guesses: readonly EvaluatedGuess[];
  maxGuesses: number;
  label: string;
  colourblind: boolean;
  canPlayAgain: boolean;
  onPlayAgain: () => void;
}

/** End-of-game panel: outcome, the answer + glossary clue, share, and replay. */
export function ResultBanner({
  status,
  solution,
  clue,
  guesses,
  maxGuesses,
  label,
  colourblind,
  canPlayAgain,
  onPlayAgain,
}: ResultBannerProps) {
  const [copied, setCopied] = useState(false);
  if (status === 'playing') return null;

  const won = status === 'won';

  async function share() {
    const text = buildShareText(guesses, {
      title: 'Broadcast Wordle',
      label,
      maxGuesses,
      won,
      colourblind,
    });
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      className="mx-auto mt-4 w-full max-w-md rounded-xl border border-edge bg-panel p-4 text-center"
      aria-live="polite"
    >
      <p
        className={cn(
          'font-mono text-sm font-bold uppercase tracking-widest',
          won ? 'text-correct' : 'text-present',
        )}
      >
        {won ? '● On air — solved' : '○ Off air'}
      </p>
      <p className="mt-2 text-ink">
        The word was{' '}
        <strong className="font-mono text-lg tracking-widest text-signal">{solution}</strong>
      </p>
      {clue && <p className="mt-1 text-sm text-ink-muted">{clue}</p>}

      <div className="mt-4 flex items-center justify-center gap-2">
        <button
          type="button"
          onClick={share}
          className="rounded-md bg-signal px-4 py-2 text-sm font-bold uppercase tracking-wide text-black hover:brightness-110"
        >
          {copied ? 'Copied ✓' : 'Share'}
        </button>
        {canPlayAgain && (
          <button
            type="button"
            onClick={onPlayAgain}
            className="rounded-md border border-edge px-4 py-2 text-sm font-semibold uppercase tracking-wide text-ink hover:bg-panel-raised"
          >
            Play again
          </button>
        )}
      </div>
      {!canPlayAgain && (
        <p className="mt-3 text-xs text-ink-muted">Next daily puzzle unlocks at midnight.</p>
      )}
    </section>
  );
}
