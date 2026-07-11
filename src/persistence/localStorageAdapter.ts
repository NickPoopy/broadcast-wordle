import type { StoragePort } from './port';

/**
 * A {@link StoragePort} backed by `window.localStorage`.
 *
 * - **Namespaced** so a facility could host multiple games on one origin without
 *   key collisions.
 * - **Fault-tolerant**: private-mode/quota/corruption errors are swallowed rather
 *   than crashing the game. A player should never lose their turn to a storage
 *   hiccup. Failures are logged for diagnostics.
 * - **SSR/no-DOM safe**: falls back to an in-memory map when `localStorage` is
 *   unavailable (tests, server rendering).
 */
export class LocalStorageAdapter implements StoragePort {
  private readonly prefix: string;
  private readonly backing: Storage | Map<string, string>;

  constructor(namespace = 'bw') {
    this.prefix = `${namespace}:`;
    this.backing = LocalStorageAdapter.resolveBacking();
  }

  private static resolveBacking(): Storage | Map<string, string> {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        // Probe: Safari private mode exposes localStorage but throws on write.
        const probe = '__bw_probe__';
        window.localStorage.setItem(probe, '1');
        window.localStorage.removeItem(probe);
        return window.localStorage;
      }
    } catch {
      /* fall through to in-memory */
    }
    return new Map<string, string>();
  }

  private read(key: string): string | null {
    const k = this.prefix + key;
    return this.backing instanceof Map ? (this.backing.get(k) ?? null) : this.backing.getItem(k);
  }

  private write(key: string, value: string): void {
    const k = this.prefix + key;
    if (this.backing instanceof Map) this.backing.set(k, value);
    else this.backing.setItem(k, value);
  }

  async get<T>(key: string): Promise<T | null> {
    try {
      const raw = this.read(key);
      return raw === null ? null : (JSON.parse(raw) as T);
    } catch (error) {
      console.warn(`[storage] failed to read "${key}"`, error);
      return null;
    }
  }

  async set<T>(key: string, value: T): Promise<void> {
    try {
      this.write(key, JSON.stringify(value));
    } catch (error) {
      console.warn(`[storage] failed to write "${key}"`, error);
    }
  }

  async remove(key: string): Promise<void> {
    try {
      const k = this.prefix + key;
      if (this.backing instanceof Map) this.backing.delete(k);
      else this.backing.removeItem(k);
    } catch (error) {
      console.warn(`[storage] failed to remove "${key}"`, error);
    }
  }
}
