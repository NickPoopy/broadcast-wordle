import { memo } from 'react';
import type { KeyState } from '@/domain/types';
import { cn } from '@/lib/cn';

export interface KeyboardProps {
  keyStates: Record<string, KeyState>;
  onKey: (letter: string) => void;
  onEnter: () => void;
  onBackspace: () => void;
  disabled: boolean;
}

const ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'] as const;

const KEY_STATE_CLASSES: Record<KeyState, string> = {
  unused: 'bg-panel-raised text-ink hover:bg-edge',
  absent: 'bg-absent/60 text-ink-muted',
  present: 'bg-present text-black',
  correct: 'bg-correct text-black',
};

/** The on-screen keyboard, colour-coded from accumulated guess results. */
export const Keyboard = memo(function Keyboard({
  keyStates,
  onKey,
  onEnter,
  onBackspace,
  disabled,
}: KeyboardProps) {
  return (
    <div className="mx-auto flex w-full max-w-[30rem] flex-col gap-1.5 px-1" aria-label="Keyboard">
      {ROWS.map((row, i) => (
        <div key={row} className="flex justify-center gap-1.5">
          {i === 2 && (
            <KeyButton wide label="Enter" onClick={onEnter} disabled={disabled}>
              ENTER
            </KeyButton>
          )}
          {row.split('').map((letter) => (
            <KeyButton
              key={letter}
              label={letter}
              onClick={() => onKey(letter)}
              disabled={disabled}
              state={keyStates[letter] ?? 'unused'}
            >
              {letter}
            </KeyButton>
          ))}
          {i === 2 && (
            <KeyButton wide label="Backspace" onClick={onBackspace} disabled={disabled}>
              ⌫
            </KeyButton>
          )}
        </div>
      ))}
    </div>
  );
});

interface KeyButtonProps {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
  disabled: boolean;
  wide?: boolean;
  state?: KeyState;
}

function KeyButton({ children, label, onClick, disabled, wide, state = 'unused' }: KeyButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'flex h-12 items-center justify-center rounded font-sans text-sm font-semibold uppercase',
        'transition-colors duration-100 disabled:opacity-50 sm:h-14',
        wide ? 'flex-[1.5] px-2 text-xs' : 'flex-1',
        KEY_STATE_CLASSES[state],
      )}
    >
      {children}
    </button>
  );
}
