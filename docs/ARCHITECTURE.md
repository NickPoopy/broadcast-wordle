# Architecture

Broadcast Wordle is a client-side single-page application. It is organised in
concentric layers, with dependencies pointing **inward**: the UI depends on
state, state depends on the domain, and the domain depends on nothing. This is
what keeps the game rules trivially testable and lets us add a backend later
without touching them.

```
┌──────────────────────────────────────────────────────────┐
│  UI (React)                                                │
│  features/*  ·  components/*                               │
│   └── renders state, dispatches actions                    │
│                                                            │
│   ┌────────────────────────────────────────────────────┐  │
│   │  State (Zustand)  ·  state/gameStore.ts             │  │
│   │   orchestrates domain + persistence                 │  │
│   │                                                     │  │
│   │   ┌──────────────┐        ┌───────────────────────┐ │  │
│   │   │ Domain (pure)│        │ Persistence (ports)   │ │  │
│   │   │ domain/*     │        │ persistence/*         │ │  │
│   │   │ engine, daily│        │ StoragePort ⇐ adapter │ │  │
│   │   │ stats, share │        └───────────────────────┘ │  │
│   │   └──────────────┘                                   │  │
│   │   ┌──────────────┐                                   │  │
│   │   │ Data         │  curated dictionaries             │  │
│   │   │ data/*       │                                   │  │
│   │   └──────────────┘                                   │  │
│   └────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────┘
```

## Layers

### `src/domain` — the rules (pure, no framework)

Plain TypeScript with **no React, no DOM, no storage**. Every function is pure
and unit-tested to a high bar (100% at time of writing).

- `engine.ts` — guess evaluation (the two-pass duplicate-letter algorithm),
  keyboard-state derivation, immutable `applyGuess` state transitions.
- `daily.ts` + `random.ts` — deterministic, seedable puzzle selection so
  "today's word" is identical for every player without a server.
- `stats.ts` — statistics and daily-streak continuity.
- `hardMode.ts` — hard-mode constraint validation.
- `share.ts` — spoiler-free emoji result grid.

Because this layer is pure, the same code could run unchanged on a server for a
future authoritative multiplayer mode.

### `src/data` — content

`dictionaries/categories.ts` holds curated `{ word, clue }` entries grouped by
discipline. `dictionary.ts` is a service that assembles a playable word pool from
the selected categories and word length, de-duplicates, and answers "is this a
valid guess?" and "what is the clue?". Adding words or a category is a data-only
change.

### `src/persistence` — ports & adapters (hexagonal)

`StoragePort` is the interface the app persists through. `LocalStorageAdapter`
implements it over `window.localStorage` (namespaced, fault-tolerant, with an
in-memory fallback). `GameRepository` is a typed façade that centralises keys and
shapes. See [ADR-0002](adr/0002-hexagonal-persistence.md).

**To add accounts/cloud sync later:** implement `StoragePort` as an `HttpAdapter`
and inject it. No domain or UI code changes.

### `src/state` — orchestration

A single Zustand store wires user intent → domain functions → persistence. It
holds no rules of its own; it calls the domain and stores the result. Modes and
settings are described declaratively in `modes.ts` so behaviour is data, not
scattered conditionals.

### `src/features` & `src/components` — UI

Feature-first folders (`game`, `settings`, `stats`) group components, hooks and
their concerns together. Shared, generic UI (`Modal`, `Toast`, `ErrorBoundary`)
lives in `components/`. Components are presentational and read from the store;
game logic never lives in a component.

## Theming

All colours are CSS custom properties (RGB triplets) consumed by Tailwind's
`rgb(var(--token) / <alpha>)` syntax. Switching the `data-color-mode` attribute
on `<html>` re-skins the entire app — including the colourblind and high-contrast
palettes — with **zero React re-renders**.

## Data flow (one guess)

1. User types → `useKeyboardInput` / on-screen `Keyboard` → `store.addLetter`.
2. Enter → `store.submitGuess` validates length, dictionary membership and (if
   enabled) hard-mode constraints.
3. On success it calls the pure `applyGuess`, derives keyboard states, updates
   the store, and persists daily progress + stats via the repository.
4. React re-renders `Board`, `Keyboard` and (on finish) `ResultBanner` from the
   new state.

## Key decisions

See the [ADR directory](adr/). Notably: Vite over Next.js (client-only game,
YAGNI on a server) and hexagonal persistence (future-proofing accounts without
premature coupling).
