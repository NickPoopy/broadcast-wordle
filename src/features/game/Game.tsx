import { useCallback, useEffect, useRef, useState } from 'react';
import { Toast } from '@/components/Toast';
import { useGameSounds } from '@/features/audio/useGameSounds';
import { useApplyTheme } from '@/features/settings/useApplyTheme';
import { SettingsModal } from '@/features/settings/SettingsModal';
import { StatsModal } from '@/features/stats/StatsModal';
import { MAX_GUESSES, WORD_LENGTH, useGameStore } from '@/state/gameStore';
import { MODES } from '@/state/modes';
import { Board } from './components/Board';
import { Header } from './components/Header';
import { HelpModal } from './components/HelpModal';
import { Keyboard } from './components/Keyboard';
import { ResultBanner } from './components/ResultBanner';
import { useKeyboardInput } from './hooks/useKeyboardInput';

type Panel = 'help' | 'stats' | 'settings' | null;

/**
 * The top-level game screen. Owns transient UI concerns (which modal is open)
 * and connects the store to the presentational components. All game rules live
 * in the store/domain — this component only orchestrates.
 */
export function Game() {
  const store = useGameStore();
  const [panel, setPanel] = useState<Panel>(null);
  const autoStatsShown = useRef(false);

  useApplyTheme(store.settings);
  useGameSounds({
    currentInput: store.currentInput,
    guesses: store.guesses,
    status: store.status,
    shakeNonce: store.shakeNonce,
    soundEnabled: store.settings.sound,
  });

  // Hydrate persisted state once on mount. Uses getState so the effect does not
  // re-run on every store update (the hook returns a fresh object each render).
  useEffect(() => {
    const { hydrated, hydrate } = useGameStore.getState();
    if (!hydrated) void hydrate();
  }, []);

  // When a game finishes, surface the stats panel once (not on every render).
  useEffect(() => {
    if (store.status !== 'playing' && !autoStatsShown.current) {
      autoStatsShown.current = true;
      const timer = setTimeout(() => setPanel('stats'), 1500);
      return () => clearTimeout(timer);
    }
    if (store.status === 'playing') autoStatsShown.current = false;
    return undefined;
  }, [store.status]);

  const paused = panel !== null;
  useKeyboardInput({
    onLetter: store.addLetter,
    onEnter: store.submitGuess,
    onBackspace: store.removeLetter,
    paused,
  });

  const playAgain = useCallback(() => {
    setPanel(null);
    store.startGame(store.mode);
  }, [store]);

  const winningRow = store.status === 'won' ? store.guesses.length : undefined;

  if (!store.hydrated) {
    return (
      <div className="flex h-full items-center justify-center text-ink-muted" role="status">
        <span className="font-mono text-sm uppercase tracking-widest">Syncing…</span>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <Header
        mode={store.mode}
        puzzleNumber={store.puzzleNumber}
        onSelectMode={store.setMode}
        onOpenHelp={() => setPanel('help')}
        onOpenStats={() => setPanel('stats')}
        onOpenSettings={() => setPanel('settings')}
      />

      <main className="flex flex-1 flex-col justify-between gap-4 py-4">
        <Board
          guesses={store.guesses}
          currentInput={store.currentInput}
          wordLength={WORD_LENGTH}
          maxGuesses={MAX_GUESSES}
          shakeNonce={store.shakeNonce}
          animate={!store.settings.reducedMotion}
        />

        {store.status !== 'playing' && (
          <ResultBanner
            status={store.status}
            solution={store.solution}
            clue={store.clue}
            guesses={store.guesses}
            maxGuesses={MAX_GUESSES}
            label={
              MODES[store.mode].isDaily && store.puzzleNumber !== null
                ? `#${store.puzzleNumber}`
                : MODES[store.mode].name
            }
            colourblind={store.settings.colorMode === 'colourblind'}
            canPlayAgain={!MODES[store.mode].isDaily}
            onPlayAgain={playAgain}
          />
        )}

        <Keyboard
          keyStates={store.keyStates}
          onKey={store.addLetter}
          onEnter={store.submitGuess}
          onBackspace={store.removeLetter}
          disabled={store.status !== 'playing'}
        />
      </main>

      <Toast toast={store.toast} onDismiss={store.clearToast} />

      <HelpModal open={panel === 'help'} onClose={() => setPanel(null)} />
      <StatsModal
        open={panel === 'stats'}
        onClose={() => setPanel(null)}
        stats={store.stats}
        {...(winningRow !== undefined ? { highlightRow: winningRow } : {})}
        onReset={store.resetStatistics}
      />
      <SettingsModal
        open={panel === 'settings'}
        onClose={() => setPanel(null)}
        settings={store.settings}
        categories={store.categories}
        onUpdate={store.updateSettings}
        onToggleCategory={store.toggleCategory}
      />
    </div>
  );
}
