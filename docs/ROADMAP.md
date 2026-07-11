# Roadmap

Living document. Milestones are shippable; each is complete and tested before the
next begins.

## Milestones

### ✅ M1 — Foundation & playable core (done)

Architecture, tooling, pure tested domain engine, 12 categories (100+ words),
persistence ports, broadcast-themed UI, four modes, stats & streaks, settings
(colourblind / high-contrast / hard mode / reduced motion / sound toggle),
share grid, PWA build, 76 unit/integration tests, scoped coverage gate.

### ✅ M2 — Hardening & UX polish (done)

- React Testing Library component tests, Playwright e2e (chromium + mobile) and
  @axe-core/playwright accessibility tests, all wired into CI.
- General English word list (300+ common words) so ordinary words are legal
  guesses; answers remain broadcast-only.
- Sound effects implemented via a synthesised Web Audio engine (no assets,
  offline-friendly), gated by the existing setting.
- Fixed an ARIA grid violation surfaced by the new a11y suite.

Deferred from M2 into M3: on-screen animation refinements and a countdown to the
next daily puzzle.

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

- **Guess list is a curated starter set** (~300 common words + broadcast terms),
  not an exhaustive English dictionary. Uncommon-but-real words may still be
  rejected; swapping in a fuller list is a data-only change (see
  `src/data/words/commonFive.ts`).
- **PWA icons** reference `pwa-192.png` / `pwa-512.png` which are not yet
  committed; the manifest still installs but uses the SVG favicon. Tracked in the
  backlog.
- **Stats are per-browser** and not synced across devices until accounts land.
