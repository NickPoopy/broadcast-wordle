import { useEffect } from 'react';
import type { Settings } from '@/state/modes';

/**
 * Reflect user settings onto the document root as data attributes, which the CSS
 * in `index.css` keys off. Doing this at the root (rather than per-component)
 * means a theme change re-skins everything with zero React re-renders.
 */
export function useApplyTheme(settings: Settings): void {
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.colorMode = settings.colorMode;
    root.dataset.reducedMotion = String(settings.reducedMotion);
  }, [settings.colorMode, settings.reducedMotion]);
}
