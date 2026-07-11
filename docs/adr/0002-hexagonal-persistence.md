# ADR-0002: Hexagonal persistence (ports & adapters)

- **Status:** Accepted
- **Date:** 2026-07-11

## Context

Today the game persists settings, stats and daily progress to `localStorage`. The
roadmap includes online accounts, cross-device sync and leaderboards, which imply
a remote backend later. We want to add those without rewriting game logic.

## Decision

Persist exclusively through a `StoragePort` interface. Provide a
`LocalStorageAdapter` today; a `GameRepository` typed façade sits on top.

```ts
interface StoragePort {
  get<T>(key: string): Promise<T | null>;
  set<T>(key: string, value: T): Promise<void>;
  remove(key: string): Promise<void>;
}
```

The methods are **async even though localStorage is synchronous**, because a
remote adapter will not be — committing to async now avoids a painful refactor
later.

## Consequences

- ➕ Accounts/cloud sync become an `HttpAdapter implements StoragePort`, injected
  via `__setRepository`. Domain, store and UI are unchanged.
- ➕ Tests inject an in-memory adapter, so they never touch real storage.
- ➕ One place (`GameRepository`) owns key names and shapes → simple future schema
  migrations/versioning.
- ➖ Slight indirection versus calling `localStorage` directly. Worth it.
