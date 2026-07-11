import { beforeEach, describe, expect, it } from 'vitest';
import { LocalStorageAdapter } from './localStorageAdapter';

describe('LocalStorageAdapter', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('round-trips a serialisable value', async () => {
    const store = new LocalStorageAdapter('test');
    await store.set('key', { a: 1, b: ['x', 'y'] });
    expect(await store.get<{ a: number; b: string[] }>('key')).toEqual({ a: 1, b: ['x', 'y'] });
  });

  it('returns null for a missing key', async () => {
    const store = new LocalStorageAdapter('test');
    expect(await store.get('nope')).toBeNull();
  });

  it('removes a value', async () => {
    const store = new LocalStorageAdapter('test');
    await store.set('key', 42);
    await store.remove('key');
    expect(await store.get('key')).toBeNull();
  });

  it('namespaces keys to avoid collisions', async () => {
    const a = new LocalStorageAdapter('nsA');
    const b = new LocalStorageAdapter('nsB');
    await a.set('same', 'A');
    await b.set('same', 'B');
    expect(await a.get('same')).toBe('A');
    expect(await b.get('same')).toBe('B');
  });

  it('returns null (not throw) when stored JSON is corrupt', async () => {
    window.localStorage.setItem('test:broken', '{not valid json');
    const store = new LocalStorageAdapter('test');
    expect(await store.get('broken')).toBeNull();
  });
});
