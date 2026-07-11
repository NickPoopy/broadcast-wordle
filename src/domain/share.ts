import type { EvaluatedGuess } from './types';

/** Emoji used in the shareable result grid, keyed by tile state. */
const EMOJI = { correct: '🟩', present: '🟨', absent: '⬛' } as const;
const EMOJI_CB = { correct: '🟦', present: '🟧', absent: '⬛' } as const;

export interface ShareOptions {
  title: string;
  /** Identifier shown in the header, e.g. a puzzle number or mode label. */
  label: string;
  maxGuesses: number;
  won: boolean;
  colourblind?: boolean;
}

/**
 * Build a spoiler-free, copy-pasteable result summary (the classic emoji grid).
 * Contains no letters, so it is safe to post publicly.
 */
export function buildShareText(guesses: readonly EvaluatedGuess[], options: ShareOptions): string {
  const palette = options.colourblind ? EMOJI_CB : EMOJI;
  const score = options.won ? `${guesses.length}/${options.maxGuesses}` : `X/${options.maxGuesses}`;
  const grid = guesses.map((row) => row.map((t) => palette[t.state]).join('')).join('\n');
  return `${options.title} ${options.label} ${score}\n\n${grid}`;
}
