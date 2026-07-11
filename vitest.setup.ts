import '@testing-library/jest-dom/vitest';

/**
 * Global test setup.
 *
 * jsdom does not implement `matchMedia`; several UI hooks (theme, reduced-motion)
 * depend on it, so we stub a sensible default here.
 */
if (!window.matchMedia) {
  window.matchMedia = (query: string) =>
    ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    }) as unknown as MediaQueryList;
}
