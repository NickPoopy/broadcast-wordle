/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { fileURLToPath, URL } from 'node:url';

/**
 * Vite configuration.
 *
 * `base` is read from an env var so the same build works whether it is deployed
 * to a root domain (Vercel/Netlify) or a sub-path (GitHub Pages: /broadcast-wordle/).
 */
export default defineConfig({
  base: process.env.VITE_BASE_PATH ?? '/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: 'Broadcast Wordle',
        short_name: 'BcastWordle',
        description: 'A daily word game for broadcast engineers.',
        theme_color: '#0b0f14',
        background_color: '#0b0f14',
        display: 'standalone',
        icons: [
          { src: 'pwa-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png' },
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    include: ['src/**/*.{test,spec}.{ts,tsx}', 'tests/unit/**/*.{test,spec}.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      /*
       * The coverage gate is scoped to the pure logic layers — the domain rules,
       * dictionary, state orchestration and persistence. These are the trust
       * boundary of the product and are held to a high bar. Presentational React
       * components are covered by React Testing Library smoke tests and (from
       * milestone M4) Playwright end-to-end + axe accessibility tests, which are
       * a better fit for UI than line coverage. See docs/TESTING.md.
       */
      include: [
        'src/domain/**/*.ts',
        'src/data/**/*.ts',
        'src/state/**/*.ts',
        'src/persistence/**/*.ts',
      ],
      exclude: [
        'src/**/*.d.ts',
        'src/**/*.test.{ts,tsx}',
        'src/**/types.ts', // pure type declarations, no runtime
        'src/**/index.ts', // barrel re-exports
        'src/persistence/port.ts', // interface only
      ],
      thresholds: {
        statements: 80,
        branches: 80,
        functions: 80,
        lines: 80,
      },
    },
  },
});
