import { Modal } from '@/components/Modal';
import { ALL_CATEGORIES, type CategoryId } from '@/data/dictionaries';
import { cn } from '@/lib/cn';
import type { ColorMode, Settings } from '@/state/modes';

export interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
  settings: Settings;
  categories: readonly CategoryId[];
  onUpdate: (patch: Partial<Settings>) => void;
  onToggleCategory: (id: CategoryId) => void;
}

const COLOR_MODES: { id: ColorMode; label: string; hint: string }[] = [
  { id: 'standard', label: 'Standard', hint: 'Green / amber' },
  { id: 'colourblind', label: 'Colourblind', hint: 'Blue / orange (Okabe–Ito)' },
  { id: 'high-contrast', label: 'High contrast', hint: 'Maximised legibility' },
];

/** Settings: accessibility, gameplay difficulty, and active categories. */
export function SettingsModal({
  open,
  onClose,
  settings,
  categories,
  onUpdate,
  onToggleCategory,
}: SettingsModalProps) {
  // Empty selection means "all categories" (see Dictionary.fromCategories).
  const isAll = categories.length === 0;

  return (
    <Modal open={open} title="Settings" onClose={onClose}>
      <section className="mb-6">
        <SectionTitle>Colour vision</SectionTitle>
        <div className="grid gap-1.5">
          {COLOR_MODES.map((cm) => (
            <button
              key={cm.id}
              type="button"
              onClick={() => onUpdate({ colorMode: cm.id })}
              aria-pressed={settings.colorMode === cm.id}
              className={cn(
                'flex items-center justify-between rounded-md border px-3 py-2 text-left text-sm',
                settings.colorMode === cm.id
                  ? 'border-signal bg-panel-raised text-ink'
                  : 'border-edge text-ink-muted hover:text-ink',
              )}
            >
              <span className="font-medium">{cm.label}</span>
              <span className="text-xs text-ink-muted">{cm.hint}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="mb-6 space-y-1">
        <SectionTitle>Gameplay &amp; accessibility</SectionTitle>
        <Toggle
          label="Hard mode"
          hint="Revealed hints must be used in later guesses"
          checked={settings.hardMode}
          onChange={(v) => onUpdate({ hardMode: v })}
        />
        <Toggle
          label="Sound effects"
          hint="Subtle key and reveal clicks"
          checked={settings.sound}
          onChange={(v) => onUpdate({ sound: v })}
        />
        <Toggle
          label="Reduce motion"
          hint="Disable tile flip and shake animations"
          checked={settings.reducedMotion}
          onChange={(v) => onUpdate({ reducedMotion: v })}
        />
      </section>

      <section>
        <SectionTitle>Categories</SectionTitle>
        <p className="mb-2 text-xs text-ink-muted">
          {isAll
            ? 'All categories active. Toggle any off to focus your practice.'
            : `${categories.length} categor${categories.length === 1 ? 'y' : 'ies'} active.`}{' '}
          Applies to your next new game.
        </p>
        <div className="grid grid-cols-2 gap-1.5">
          {ALL_CATEGORIES.map((c) => {
            const active = isAll || categories.includes(c.id);
            return (
              <label
                key={c.id}
                className={cn(
                  'flex cursor-pointer items-center gap-2 rounded-md border px-2.5 py-2 text-xs',
                  active ? 'border-signal/60 text-ink' : 'border-edge text-ink-muted',
                )}
              >
                <input
                  type="checkbox"
                  className="accent-signal"
                  checked={active}
                  onChange={() => onToggleCategory(c.id)}
                />
                <span>{c.name}</span>
              </label>
            );
          })}
        </div>
      </section>
    </Modal>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
      {children}
    </h3>
  );
}

function Toggle({
  label,
  hint,
  checked,
  onChange,
}: {
  label: string;
  hint: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between rounded-md px-1 py-2 text-left"
    >
      <span>
        <span className="block text-sm font-medium text-ink">{label}</span>
        <span className="block text-xs text-ink-muted">{hint}</span>
      </span>
      <span
        className={cn(
          'relative h-6 w-11 shrink-0 rounded-full transition-colors',
          checked ? 'bg-signal' : 'bg-edge',
        )}
      >
        <span
          className={cn(
            'absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform',
            checked ? 'translate-x-5' : 'translate-x-0.5',
          )}
        />
      </span>
    </button>
  );
}
