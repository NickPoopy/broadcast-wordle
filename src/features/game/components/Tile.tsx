import { memo } from 'react';
import type { LetterState } from '@/domain/types';
import { cn } from '@/lib/cn';

export type TileState = LetterState | 'empty' | 'filled';

export interface TileProps {
  letter: string;
  state: TileState;
  /** Position in the row, used to stagger the flip reveal animation. */
  index: number;
  /** Whether this row has been submitted (drives the flip animation). */
  revealed: boolean;
  animate: boolean;
}

const STATE_CLASSES: Record<TileState, string> = {
  empty: 'border-edge bg-transparent text-ink',
  filled: 'border-ink-muted bg-transparent text-ink',
  absent: 'border-absent bg-absent text-white',
  present: 'border-present bg-present text-black',
  correct: 'border-correct bg-correct text-black',
};

const STATE_LABEL: Record<TileState, string> = {
  empty: 'empty',
  filled: 'filled',
  absent: 'not in word',
  present: 'wrong position',
  correct: 'correct',
};

/**
 * A single letter cell. Purely presentational and memoised — the board can hold
 * 30+ of these and we only want the ones that changed to re-render.
 */
export const Tile = memo(function Tile({ letter, state, index, revealed, animate }: TileProps) {
  const isScored = state === 'correct' || state === 'present' || state === 'absent';
  return (
    <div
      className={cn(
        'flex aspect-square w-full items-center justify-center rounded-[3px] border-2',
        'font-mono text-2xl font-bold uppercase select-none sm:text-3xl',
        'transition-colors duration-150',
        STATE_CLASSES[state],
        animate && revealed && isScored && 'animate-flip',
        animate && state === 'filled' && 'animate-pop',
      )}
      style={animate && revealed ? { animationDelay: `${index * 90}ms` } : undefined}
      // A tile is a cell within the board's ARIA grid (grid > row > gridcell).
      // Using role="img" here is invalid as a row child and fails axe.
      role="gridcell"
      aria-label={letter ? `${letter}, ${STATE_LABEL[state]}` : 'empty'}
    >
      {letter}
    </div>
  );
});
