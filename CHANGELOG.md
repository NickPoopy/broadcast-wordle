# Changelog

All notable changes to this project are documented here. The format is based on
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project adheres
to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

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
