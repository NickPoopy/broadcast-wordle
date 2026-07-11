import { Modal } from '@/components/Modal';
import { winPercentage, type Statistics } from '@/domain/stats';
import { cn } from '@/lib/cn';

export interface StatsModalProps {
  open: boolean;
  onClose: () => void;
  stats: Statistics;
  /** The winning guess row to highlight in the distribution, if just finished. */
  highlightRow?: number;
  onReset: () => void;
}

/** Statistics dashboard: headline figures plus a guess-distribution histogram. */
export function StatsModal({ open, onClose, stats, highlightRow, onReset }: StatsModalProps) {
  const maxCount = Math.max(1, ...stats.guessDistribution);

  return (
    <Modal open={open} title="Statistics" onClose={onClose}>
      <dl className="mb-6 grid grid-cols-4 gap-2 text-center">
        <Stat label="Played" value={stats.gamesPlayed} />
        <Stat label="Win %" value={winPercentage(stats)} />
        <Stat label="Streak" value={stats.currentStreak} />
        <Stat label="Best" value={stats.maxStreak} />
      </dl>

      <h3 className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
        Guess distribution
      </h3>
      <div className="flex flex-col gap-1">
        {stats.guessDistribution.map((count, i) => {
          const pct = Math.round((count / maxCount) * 100);
          return (
            <div key={i} className="flex items-center gap-2">
              <span className="w-4 text-right font-mono text-xs text-ink-muted">{i + 1}</span>
              <div className="flex-1">
                <div
                  className={cn(
                    'flex h-5 min-w-[1.5rem] items-center justify-end rounded-sm px-1.5 font-mono text-xs font-bold text-black',
                    highlightRow === i + 1 ? 'bg-signal' : 'bg-correct',
                  )}
                  style={{ width: `${Math.max(pct, 8)}%` }}
                >
                  {count}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onReset}
        className="mt-6 w-full rounded-md border border-edge py-2 text-xs font-semibold uppercase tracking-wide text-ink-muted hover:border-absent hover:text-ink"
      >
        Reset statistics
      </button>
    </Modal>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <dd className="font-mono text-2xl font-bold text-ink">{value}</dd>
      <dt className="mt-1 text-[10px] uppercase tracking-wide text-ink-muted">{label}</dt>
    </div>
  );
}
