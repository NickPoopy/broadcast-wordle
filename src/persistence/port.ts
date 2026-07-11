/**
 * Persistence port (hexagonal architecture).
 *
 * The game talks to storage only through this interface. Today the sole adapter
 * is browser localStorage; tomorrow an `HttpAdapter` backed by user accounts can
 * implement the same contract and be swapped in with zero changes to game logic.
 *
 * Methods are async by design even though localStorage is synchronous — a remote
 * adapter will not be, and committing to async now avoids a painful refactor.
 */
export interface StoragePort {
  /** Read and deserialise a value, or `null` if absent/corrupt. */
  get<T>(key: string): Promise<T | null>;
  /** Serialise and persist a value. */
  set<T>(key: string, value: T): Promise<void>;
  /** Remove a value. */
  remove(key: string): Promise<void>;
}
