# ADR-0003: Scope the coverage gate to logic layers

- **Status:** Accepted
- **Date:** 2026-07-11

## Context

We want a meaningful, enforced coverage gate without gaming the metric by writing
low-value tests that render components purely to raise a number.

## Decision

The coverage threshold (80% across statements/branches/functions/lines) is
enforced only over the **logic layers**: `src/domain`, `src/data`, `src/state`,
`src/persistence`. Presentational React components are excluded from the
line-coverage gate and are instead covered by React Testing Library behavioural
tests and Playwright end-to-end + axe accessibility tests (milestone M4).

Type-only files and barrel re-exports are excluded (no runtime code).

## Rationale

- Line coverage is a strong signal for pure logic and a weak one for UI. A green
  tile rendering is better verified by an e2e/a11y test than by asserting a
  `className`.
- Concentrating rigor where bugs are costly (the rules engine, currently 100%)
  gives a truthful quality signal rather than an inflated aggregate.

## Consequences

- ➕ The gate is honest and hard to game.
- ➕ Domain sits at 100%, overall logic ~92%.
- ➖ Component regressions are caught by e2e/RTL rather than unit coverage; until
  those land in M4 there is a smaller safety net on pure-UI code. Documented in
  [ROADMAP](../ROADMAP.md) and [TESTING](../TESTING.md).
