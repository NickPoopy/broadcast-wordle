# ADR-0001: Vite + React SPA instead of Next.js

- **Status:** Accepted
- **Date:** 2026-07-11

## Context

The brief expressed a preference for Next.js but allowed "Vite if more
appropriate". We need a stack that is fast, mobile-friendly, PWA-capable, and
architected for future server features (accounts, multiplayer, leaderboards).

## Decision

Build a client-side SPA with **Vite + React 18 + TypeScript**, not Next.js.

## Rationale

- The game is **fully client-side**. The daily puzzle is derived deterministically
  from the calendar date on the client (`domain/daily.ts`); there is nothing to
  server-render and no data to fetch on load.
- Adding Next.js now means shipping and operating a Node server with **nothing to
  serve** — accidental complexity (YAGNI).
- Vite yields faster builds/HMR, a leaner PWA, and trivial static hosting
  (GitHub Pages, Netlify, S3, any CDN).
- Future server needs are handled **without coupling now** via the hexagonal
  `StoragePort` (see [ADR-0002](0002-hexagonal-persistence.md)): when accounts
  arrive we add an `HttpAdapter` and, if needed, a separate API service — the
  domain and UI are untouched.

## Consequences

- ➕ Minimal footprint, fast, cheap to host, easy to reason about.
- ➕ Pure domain layer is reusable on a future server verbatim.
- ➖ When we do add a backend it is a separate service rather than colocated API
  routes. Acceptable — it keeps the front end deployable as static assets and the
  boundary explicit.

## Alternatives considered

- **Next.js** — rejected as premature server complexity for a client-only game.
- **Plain SPA without a state library** — rejected; Zustand keeps the store tiny
  and testable without prop-drilling.
