# Testing guide

## Philosophy

The **pure logic is the trust boundary**, so that is where testing effort is
concentrated. A bug in `evaluateGuess` ruins every game; a pixel off in a tile
does not. Tests are colocated with the code they cover (`*.test.ts` next to the
source).

## The test pyramid

| Layer                    | Tool                                 | Status       |
| ------------------------ | ------------------------------------ | ------------ |
| Unit — domain/data/state | Vitest                               | ✅ 101 tests |
| Integration — store/Game | Vitest + in-memory adapter           | ✅           |
| Component — UI           | React Testing Library                | ✅           |
| End-to-end               | Playwright (chromium + mobile)       | ✅           |
| Accessibility            | @axe-core/playwright (WCAG 2.1 A/AA) | ✅           |
| Visual regression        | Playwright snapshots                 | 🔜 M3        |

## Coverage policy

The coverage gate (80% statements/branches/functions/lines) is **scoped to the
logic layers** — `src/domain`, `src/data`, `src/state`, `src/persistence` — which
currently sit at ~94% overall and 100% for the domain.

Presentational React components are deliberately **excluded from the line-coverage
gate**. Line coverage is a poor proxy for UI correctness; those components are
verified instead with React Testing Library behavioural tests and Playwright
end-to-end + axe accessibility tests. This is a conscious, documented trade-off,
not an oversight — see [ADR-0003](adr/0003-coverage-policy.md).

Pure type-only files (`types.ts`, `port.ts`) and barrel `index.ts` re-exports are
excluded because they contain no runtime logic.

## Running

```bash
npm run test             # unit/integration/component, once
npm run test:watch       # watch mode
npm run test:coverage    # with the coverage gate

npm run test:e2e:install # one-time: download the Playwright browser
npm run test:e2e         # Playwright e2e + axe (builds & previews first)
```

## End-to-end & accessibility

Playwright specs live in `tests/e2e/` and run against the **production preview
build**, so they exercise exactly what ships. `game.spec.ts` covers the happy
paths (load, guess, validation, help dialog, mode switch); `accessibility.spec.ts`
runs axe-core over the main screen, the settings dialog and high-contrast mode,
failing the build on any `serious`/`critical` WCAG 2.1 A/AA violation.

> The a11y suite already earned its keep: it caught an invalid ARIA structure
> (tiles exposed as `role="img"` inside a `role="row"`), which was fixed to
> `role="gridcell"`.

## Notable test cases

- **Duplicate letters** (`engine.test.ts`) — the classic Wordle edge case where a
  repeated guess letter must not be over-awarded once the solution's copies are
  consumed. Worked examples for `RADIO/AUDIO`, `BABES/ABBEY`, `LLAMA/LEVEL`.
- **Daily determinism** (`daily.test.ts`) — same date ⇒ same word; the sequence
  varies across days.
- **Streak continuity** (`stats.test.ts`) — the streak only extends for
  consecutive daily puzzles and resets on a skipped day.
- **Data integrity** (`dictionary.test.ts`) — every answer is exactly five
  upper-case letters and every entry has a clue. This fails the build if a
  malformed word is added.

## Adding a test

Create `thing.test.ts` next to `thing.ts` and `import { describe, it, expect }
from 'vitest'`. For store tests, inject an in-memory `StoragePort` via
`__setRepository` so real `localStorage` is never touched (see
`gameStore.test.ts`).
