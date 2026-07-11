# Roadmap

Living document. Milestones are shippable; each is complete and tested before the
next begins.

## Milestones

### ✅ M1 — Foundation & playable core (done)

Architecture, tooling, pure tested domain engine, 12 categories (100+ words),
persistence ports, broadcast-themed UI, four modes, stats & streaks, settings
(colourblind / high-contrast / hard mode / reduced motion / sound toggle),
share grid, PWA build, 76 unit/integration tests, scoped coverage gate.

### 🔜 M2 — Hardening & UX polish

- React Testing Library component tests + Playwright e2e + axe a11y in CI.
- General English word list so any common word is a legal guess.
- Sound-effect implementation (currently a settings toggle only).
- On-screen animation refinements; win/lose micro-interactions.
- Countdown to next daily puzzle.

### 🔜 M3 — Content & configuration

- Six-letter mode (`KAHUNA`, `ROUTER`, `SUBNET`…). Engine is already
  length-agnostic.
- In-app glossary browser built from category clues.
- User-defined custom dictionaries (paste-a-word-list).
- Difficulty presets (word rarity tiers).

### 🔮 Future expansion (architected for, not yet built)

- Online accounts (implement `StoragePort` as an `HttpAdapter`).
- Daily & company leaderboards.
- Multiplayer / head-to-head; tournament mode.
- Hints & achievements.
- Admin portal for curating dictionaries.
- Analytics & A/B of word difficulty.
- Internationalisation / multiple languages.

## Backlog

- [ ] Persist per-mode stats separately (currently combined).
- [ ] Keyboard shortcut to start a new game.
- [ ] Export/import local stats as JSON.
- [ ] Theme: light mode for print/handout contexts.
- [ ] Generate PWA PNG icons at build time.

## Known issues / limitations

- **Guess validation is dictionary-limited.** Only curated broadcast terms are
  accepted as guesses (not all English words). Tracked for M2.
- **PWA icons** reference `pwa-192.png` / `pwa-512.png` which are not yet
  committed; the manifest still installs but uses the SVG favicon. Tracked in the
  backlog.
- **Stats are per-browser** and not synced across devices until accounts land.
