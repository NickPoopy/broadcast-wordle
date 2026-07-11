# Broadcast Wordle

> A Wordle-inspired daily word game built for the people who keep pictures and
> sound on air — broadcast, vision, network, replay, camera, audio and lighting
> engineers.

Guess the five-letter broadcast term in six tries. Every answer is real kit or
terminology from the gallery, MCR, engineering bay or OB truck — from `TALLY`
and `TRIAX` to `ST2110`-era vocabulary like `SMPTE`, `SYNCE` and `PATHS`.

![status](https://img.shields.io/badge/status-M1%20playable-22d3ee)
![license](https://img.shields.io/badge/license-MIT-green)
![tests](https://img.shields.io/badge/tests-101%20passing-brightgreen)

---

## Highlights

- 🎛 **Broadcast aesthetic** — dark control-room UI inspired by Arista, EVS,
  Lawo, Ross, Sony and Grass Valley engineering dashboards.
- 🗓 **Four modes** — Daily (shared, streak-building), Unlimited, Random and
  Practice.
- 📚 **Twelve specialist dictionaries** — Broadcast Engineering, Vision Mixing,
  IP Networking, ST 2110 / IP Media, PTP / Timing, NMOS / Control, Replay,
  Camera, Audio, Lighting, Transmission and Engineering Slang. Toggle any on/off.
- ♿ **Accessible by design** — WCAG-minded contrast, colourblind (Okabe–Ito)
  and high-contrast palettes, reduced-motion support, full keyboard play, ARIA
  live regions and focus management.
- 📈 **Statistics & streaks** — win percentage, current/max streak and a guess
  distribution histogram, all stored locally.
- 📱 **PWA-ready & responsive** — installable, offline-capable, mobile-friendly,
  desktop-first.
- 🧪 **Production engineering** — strict TypeScript, pure & tested domain logic,
  hexagonal persistence, CI quality gates.

## Quick start

```bash
npm install     # install dependencies (Node 20+)
npm run dev      # start the dev server at http://localhost:5173
```

### Common scripts

| Script                  | What it does                                    |
| ----------------------- | ----------------------------------------------- |
| `npm run dev`           | Start Vite dev server with HMR                  |
| `npm run build`         | Type-check and build the production bundle      |
| `npm run preview`       | Preview the production build locally            |
| `npm run test`          | Run the unit/integration test suite once        |
| `npm run test:watch`    | Run tests in watch mode                         |
| `npm run test:coverage` | Run tests with a coverage report + quality gate |
| `npm run test:e2e`      | Playwright e2e + axe a11y (builds & previews)   |
| `npm run lint`          | ESLint (a11y, React, TypeScript) with zero-warn |
| `npm run typecheck`     | `tsc --noEmit` strict type check                |
| `npm run format`        | Prettier write                                  |
| `npm run validate`      | typecheck + lint + test (the pre-merge gate)    |

## How to play

1. Type a five-letter broadcast word and press **Enter**.
2. Tiles light up like a signal check:
   - 🟩 **Correct** — right letter, right position ("locked on").
   - 🟨 **Present** — right letter, wrong position.
   - ⬛ **Absent** — not in the word.
3. Solve it within six guesses. The **Daily** puzzle is the same for everyone
   and builds your streak.

Full rules: [docs/GAME_RULES.md](docs/GAME_RULES.md).

## Documentation

| Doc                                  | Contents                                    |
| ------------------------------------ | ------------------------------------------- |
| [Architecture](docs/ARCHITECTURE.md) | Layers, data flow, design decisions         |
| [Testing guide](docs/TESTING.md)     | Strategy, coverage policy, how to add tests |
| [Game rules](docs/GAME_RULES.md)     | Full gameplay & scoring reference           |
| [Roadmap](docs/ROADMAP.md)           | Milestones, backlog, known issues           |
| [ADRs](docs/adr/)                    | Architecture Decision Records               |
| [Contributing](CONTRIBUTING.md)      | Setup, workflow, commit conventions         |
| [Changelog](CHANGELOG.md)            | Release history                             |

## Adding words

Words live in [`src/data/dictionaries/categories.ts`](src/data/dictionaries/categories.ts)
as `{ word, clue }` entries grouped by category. Add a five-letter, letters-only
term with a short gloss and it is picked up automatically — the data-integrity
test enforces the format. To add a whole new discipline, export a new `Category`
and register it in [`categories.ts`](src/data/dictionaries/categories.ts).

## Tech stack

React 18 · TypeScript (strict) · Vite · TailwindCSS · Zustand · Vitest +
Testing Library · Playwright + axe-core · vite-plugin-pwa · GitHub Actions.

See [ADR-0001](docs/adr/0001-tech-stack.md) for why Vite over Next.js.

## License

[MIT](LICENSE) © Broadcast Wordle contributors.
