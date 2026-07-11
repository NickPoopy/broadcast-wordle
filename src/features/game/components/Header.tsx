import { cn } from '@/lib/cn';
import { MODE_LIST, type GameMode } from '@/state/modes';

export interface HeaderProps {
  mode: GameMode;
  puzzleNumber: number | null;
  onSelectMode: (mode: GameMode) => void;
  onOpenHelp: () => void;
  onOpenStats: () => void;
  onOpenSettings: () => void;
}

/** Top bar: brand identity, live mode selector, and access to the panels. */
export function Header({
  mode,
  puzzleNumber,
  onSelectMode,
  onOpenHelp,
  onOpenStats,
  onOpenSettings,
}: HeaderProps) {
  return (
    <header className="border-b border-edge bg-panel/80 backdrop-blur">
      <div className="mx-auto flex max-w-2xl items-center justify-between gap-2 px-3 py-2.5">
        <div className="flex items-center gap-2">
          {/* On-air style indicator dot */}
          <span
            className="h-2.5 w-2.5 shrink-0 rounded-full bg-signal shadow-[0_0_8px] shadow-signal"
            aria-hidden
          />
          <div className="leading-none">
            <h1 className="font-mono text-base font-bold tracking-tight text-ink">
              BROADCAST<span className="text-signal">WORDLE</span>
            </h1>
            <p className="mt-0.5 font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              {mode === 'daily' && puzzleNumber !== null
                ? `Puzzle #${puzzleNumber}`
                : `${mode} mode`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <IconButton label="How to play" onClick={onOpenHelp}>
            ?
          </IconButton>
          <IconButton label="Statistics" onClick={onOpenStats}>
            {/* bar chart */}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
              <rect x="1" y="9" width="3" height="6" rx="0.5" />
              <rect x="6.5" y="5" width="3" height="10" rx="0.5" />
              <rect x="12" y="2" width="3" height="13" rx="0.5" />
            </svg>
          </IconButton>
          <IconButton label="Settings" onClick={onOpenSettings}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden
            >
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
          </IconButton>
        </div>
      </div>

      {/* Mode selector */}
      <nav
        className="mx-auto flex max-w-2xl gap-1 overflow-x-auto px-3 pb-2"
        aria-label="Game mode"
      >
        {MODE_LIST.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => onSelectMode(m.id)}
            aria-pressed={mode === m.id}
            title={m.description}
            className={cn(
              'rounded-full px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wide transition-colors',
              mode === m.id
                ? 'bg-signal text-black'
                : 'bg-panel-raised text-ink-muted hover:text-ink',
            )}
          >
            {m.name}
          </button>
        ))}
      </nav>
    </header>
  );
}

function IconButton({
  children,
  label,
  onClick,
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="flex h-9 w-9 items-center justify-center rounded-md text-ink-muted hover:bg-panel-raised hover:text-ink"
    >
      {children}
    </button>
  );
}
