import { useEffect } from 'react';

export interface KeyboardHandlers {
  onLetter: (letter: string) => void;
  onEnter: () => void;
  onBackspace: () => void;
  /** When true, physical key handling is suspended (e.g. a modal is open). */
  paused?: boolean;
}

/**
 * Bind physical keyboard input to game actions.
 *
 * Ignores key events that carry modifier keys (so browser shortcuts like
 * Ctrl+R still work) and suspends itself while `paused` — the modal owner sets
 * that so typing in a dialog does not leak into the board.
 */
export function useKeyboardInput({
  onLetter,
  onEnter,
  onBackspace,
  paused,
}: KeyboardHandlers): void {
  useEffect(() => {
    if (paused) return;

    function handle(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const { key } = event;
      if (key === 'Enter') {
        onEnter();
      } else if (key === 'Backspace' || key === 'Delete') {
        onBackspace();
      } else if (/^[a-zA-Z]$/.test(key)) {
        onLetter(key);
      }
    }

    window.addEventListener('keydown', handle);
    return () => window.removeEventListener('keydown', handle);
  }, [onLetter, onEnter, onBackspace, paused]);
}
