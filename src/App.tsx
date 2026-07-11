import { ErrorBoundary } from '@/components/ErrorBoundary';
import { Game } from '@/features/game/Game';

/** Application shell. Keeps global providers/boundaries out of the game itself. */
export function App() {
  return (
    <ErrorBoundary>
      <div className="mx-auto h-full max-w-2xl">
        <Game />
      </div>
    </ErrorBoundary>
  );
}
