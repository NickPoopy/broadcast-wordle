/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Broadcast control-room palette. Semantic tokens map to CSS variables so
        // themes (dark / high-contrast / colourblind) can be swapped at runtime.
        panel: {
          DEFAULT: 'rgb(var(--bw-panel) / <alpha-value>)',
          raised: 'rgb(var(--bw-panel-raised) / <alpha-value>)',
        },
        rack: 'rgb(var(--bw-rack) / <alpha-value>)',
        edge: 'rgb(var(--bw-edge) / <alpha-value>)',
        ink: {
          DEFAULT: 'rgb(var(--bw-ink) / <alpha-value>)',
          muted: 'rgb(var(--bw-ink-muted) / <alpha-value>)',
        },
        signal: 'rgb(var(--bw-signal) / <alpha-value>)',
        // Tile states — driven by variables for accessible-palette switching.
        correct: 'rgb(var(--bw-correct) / <alpha-value>)',
        present: 'rgb(var(--bw-present) / <alpha-value>)',
        absent: 'rgb(var(--bw-absent) / <alpha-value>)',
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        pop: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.08)' },
          '100%': { transform: 'scale(1)' },
        },
        flip: {
          '0%': { transform: 'rotateX(0deg)' },
          '50%': { transform: 'rotateX(90deg)' },
          '100%': { transform: 'rotateX(0deg)' },
        },
        shake: {
          '10%, 90%': { transform: 'translateX(-1px)' },
          '20%, 80%': { transform: 'translateX(2px)' },
          '30%, 50%, 70%': { transform: 'translateX(-4px)' },
          '40%, 60%': { transform: 'translateX(4px)' },
        },
      },
      animation: {
        pop: 'pop 120ms ease-out',
        flip: 'flip 320ms ease-in-out',
        shake: 'shake 500ms ease-in-out',
      },
    },
  },
  plugins: [],
};
