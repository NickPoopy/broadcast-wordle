import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SoundManager } from './SoundManager';

/** Minimal fake Web Audio graph that records how many oscillators were started. */
function installFakeAudio() {
  const started: number[] = [];
  const gainNode = {
    gain: {
      setValueAtTime: vi.fn(),
      exponentialRampToValueAtTime: vi.fn(),
    },
    connect: vi.fn(() => ({ connect: vi.fn() })),
  };
  class FakeAudioContext {
    state = 'running';
    currentTime = 0;
    destination = {};
    resume = vi.fn();
    createOscillator() {
      return {
        type: 'sine',
        frequency: { setValueAtTime: vi.fn() },
        connect: vi.fn(() => gainNode),
        start: vi.fn(() => started.push(1)),
        stop: vi.fn(),
      };
    }
    createGain() {
      return gainNode;
    }
  }
  (window as unknown as { AudioContext: unknown }).AudioContext =
    FakeAudioContext as unknown as typeof AudioContext;
  return { started };
}

describe('SoundManager', () => {
  let started: number[];

  beforeEach(() => {
    started = installFakeAudio().started;
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('does nothing when disabled', () => {
    const sm = new SoundManager();
    sm.play('key');
    expect(started).toHaveLength(0);
  });

  it('plays a tone when enabled', () => {
    const sm = new SoundManager();
    sm.setEnabled(true);
    sm.play('key');
    expect(started.length).toBeGreaterThan(0);
  });

  it('plays a multi-tone melody for a win', () => {
    const sm = new SoundManager();
    sm.setEnabled(true);
    sm.play('win');
    expect(started.length).toBe(3); // three notes in the win stinger
  });

  it('reflects the enabled flag', () => {
    const sm = new SoundManager();
    expect(sm.isEnabled).toBe(false);
    sm.setEnabled(true);
    expect(sm.isEnabled).toBe(true);
  });

  it('is safe when Web Audio is unavailable', () => {
    (window as unknown as { AudioContext: unknown }).AudioContext = undefined;
    const sm = new SoundManager();
    sm.setEnabled(true);
    expect(() => sm.play('key')).not.toThrow();
  });
});
