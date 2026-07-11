import { useEffect, useState } from 'react';
import type { Toast as ToastModel } from '@/state/gameStore';

export interface ToastProps {
  toast: ToastModel | null;
  onDismiss: () => void;
  /** Auto-dismiss delay in ms. */
  duration?: number;
}

/**
 * A single, top-centred transient message. Announced politely to screen readers
 * via an `aria-live` region. Re-triggers on `toast.nonce` even for repeat text.
 */
export function Toast({ toast, onDismiss, duration = 1600 }: ToastProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!toast) return;
    setVisible(true);
    const hide = setTimeout(() => setVisible(false), duration);
    const clear = setTimeout(onDismiss, duration + 200);
    return () => {
      clearTimeout(hide);
      clearTimeout(clear);
    };
  }, [toast, duration, onDismiss]);

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-20 z-50 flex justify-center px-4"
      aria-live="polite"
      role="status"
    >
      {toast && (
        <div
          className={`rounded-md border border-edge bg-panel-raised px-4 py-2 text-sm font-medium text-ink shadow-lg transition-all duration-200 ${
            visible ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0'
          }`}
        >
          {toast.text}
        </div>
      )}
    </div>
  );
}
