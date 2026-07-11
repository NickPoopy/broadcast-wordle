import { useEffect, useRef } from 'react';
import type { EvaluatedGuess, GameStatus } from '@/domain/types';
import { soundManager } from './SoundManager';

export interface GameSoundInputs {
  currentInput: string;
  guesses: readonly EvaluatedGuess[];
  status: GameStatus;
  shakeNonce: number;
  soundEnabled: boolean;
}

/**
 * Translate game-state transitions into UI sounds, respecting the user setting.
 *
 * Rather than threading callbacks through every component, this hook observes the
 * few pieces of store state that correspond to audible events and diffs them
 * against their previous values. This keeps all audio concerns in one place and
 * out of the pure store/domain.
 */
export function useGameSounds({
  currentInput,
  guesses,
  status,
  shakeNonce,
  soundEnabled,
}: GameSoundInputs): void {
  const prevInputLen = useRef(currentInput.length);
  const prevGuessCount = useRef(guesses.length);
  const prevShake = useRef(shakeNonce);
  const prevStatus = useRef<GameStatus>(status);

  // Keep the engine's enabled flag in sync with the setting.
  useEffect(() => {
    soundManager.setEnabled(soundEnabled);
  }, [soundEnabled]);

  // Typing / deleting.
  useEffect(() => {
    const len = currentInput.length;
    if (len > prevInputLen.current) soundManager.play('key');
    else if (len < prevInputLen.current) soundManager.play('delete');
    prevInputLen.current = len;
  }, [currentInput]);

  // Invalid submit (row shake).
  useEffect(() => {
    if (shakeNonce > prevShake.current) soundManager.play('invalid');
    prevShake.current = shakeNonce;
  }, [shakeNonce]);

  // A new row was scored, and win/lose stingers.
  useEffect(() => {
    const guessAdded = guesses.length > prevGuessCount.current;
    prevGuessCount.current = guesses.length;

    if (status !== prevStatus.current) {
      if (status === 'won') soundManager.play('win');
      else if (status === 'lost') soundManager.play('lose');
      else if (guessAdded) soundManager.play('reveal');
    } else if (guessAdded) {
      soundManager.play('reveal');
    }
    prevStatus.current = status;
  }, [guesses.length, status]);
}
