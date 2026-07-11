# Changelog

All notable changes to this project are documented here. The format is based on
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project adheres
to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added — Milestone M2: Hardening & UX polish

- General English guess list (300+ common five-letter words) so ordinary words
  like `VIDEO`/`CRANE` are legal guesses; answers stay broadcast-only.
- Synthesised Web Audio sound effects (key/delete/invalid/reveal/win/lose), no
  external assets, gated by the sound setting.
- React Testing Library component/integration tests (Tile, Keyboard, full Game
  play-through), Playwright e2e (chromium + mobile) and @axe-core/playwright
  WCAG 2.1 A/AA accessibility tests; new CI job runs them.
- Test count 76 → 101; logic-layer coverage ~94% (domain 100%).

### Fixed

- Corrected an invalid ARIA grid structure (tiles were `role="img"` inside a
  `role="row"`; now `role="gridcell"`), caught by the new axe suite.
- Gave the `VIDEO` entry a proper glossary clue.

## [0.1.0] — 2026-07-11

### Added — Milestone M1: Foundation & playable core

- Pure, tested domain engine: guess evaluation with correct duplicate-letter
  handling, deterministic daily-puzzle seeding, statistics & streaks, hard-mode
  validation, spoiler-free share grid.
- Twelve curated broadcast categories with 100+ five-letter terms and glossary
  clues; extensible, toggleable dictionary service.
- Hexagonal persistence: `StoragePort` with a fault-tolerant, namespaced
  `LocalStorageAdapter` and a typed `GameRepository`.
- Zustand store orchestrating four modes: Daily, Unlimited, Random, Practice.
- Broadcast control-room UI: animated tile board, colour-coded keyboard, header
  with live mode selector, stats/settings/help modals, end-of-game result banner.
- Accessibility: colourblind (Okabe–Ito) and high-contrast palettes,
  reduced-motion support, full keyboard play, ARIA live regions, focus
  management, visible focus rings, error boundary.
- PWA build (installable, offline precache) via vite-plugin-pwa.
- Tooling: strict TypeScript, ESLint (a11y/React/TS), Prettier, EditorConfig.
- 76 unit/integration tests; coverage gate scoped to logic layers (~92% overall,
  100% domain).
- CI pipeline (typecheck, lint, format check, test + coverage, build, bundle-size
  report, security audit) and GitHub repository hygiene.
- Documentation: README, architecture, testing, game rules, roadmap, ADRs,
  contributing guide.

[Unreleased]: https://example.com/broadcast-wordle/compare/v0.1.0...HEAD
[0.1.0]: https://example.com/broadcast-wordle/releases/tag/v0.1.0
