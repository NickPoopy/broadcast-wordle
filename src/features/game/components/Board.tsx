import { cn } from '@/lib/cn';
import type { EvaluatedGuess } from '@/domain/types';
import { Tile, type TileState } from './Tile';

export interface BoardProps {
  guesses: readonly EvaluatedGuess[];
  currentInput: string;
  wordLength: number;
  maxGuesses: number;
  /** Bumped on an invalid submit; the active row remounts and plays a shake. */
  shakeNonce: number;
  animate: boolean;
}

/**
 * The guess grid. Renders completed (evaluated) rows, the active input row, and
 * empty rows. The active row is keyed by {@link BoardProps.shakeNonce} so that an
 * invalid guess remounts just that row and replays the shake animation, without
 * disturbing input-driven re-renders.
 */
export function Board({
  guesses,
  currentInput,
  wordLength,
  maxGuesses,
  shakeNonce,
  animate,
}: BoardProps) {
  const activeRow = guesses.length;

  return (
    <div
      className="mx-auto grid w-full max-w-[22rem] gap-1.5 px-2"
      style={{ gridTemplateRows: `repeat(${maxGuesses}, minmax(0, 1fr))` }}
      role="grid"
      aria-label="Guess grid"
    >
      {Array.from({ length: maxGuesses }, (_, row) => {
        const evaluated = guesses[row];
        const isActive = row === activeRow;
        const shaking = isActive && shakeNonce > 0;
        return (
          <div
            key={isActive ? `active-${shakeNonce}` : `row-${row}`}
            role="row"
            className={cn('grid gap-1.5', animate && shaking && 'animate-shake')}
            style={{ gridTemplateColumns: `repeat(${wordLength}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: wordLength }, (_, col) => {
              let letter = '';
              let state: TileState = 'empty';
              if (evaluated) {
                letter = evaluated[col]?.letter ?? '';
                state = evaluated[col]?.state ?? 'empty';
              } else if (isActive && col < currentInput.length) {
                letter = currentInput[col] ?? '';
                state = 'filled';
              }
              return (
                <Tile
                  key={col}
                  index={col}
                  letter={letter}
                  state={state}
                  revealed={Boolean(evaluated)}
                  animate={animate}
                />
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
