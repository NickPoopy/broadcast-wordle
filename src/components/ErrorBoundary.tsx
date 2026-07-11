import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}
interface State {
  hasError: boolean;
}

/**
 * Last line of defence: catches render-time exceptions so a bug in one component
 * shows a recoverable message instead of a blank white screen — important for an
 * app that might run unattended on a gallery monitor.
 */
export class ErrorBoundary extends Component<Props, State> {
  override state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  override componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('[ErrorBoundary]', error, info.componentStack);
  }

  override render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
          <p className="font-mono text-sm uppercase tracking-widest text-present">○ Signal lost</p>
          <p className="max-w-sm text-sm text-ink-muted">
            Something went wrong. Reloading usually clears it.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-md bg-signal px-4 py-2 text-sm font-bold uppercase text-black"
          >
            Reload
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
