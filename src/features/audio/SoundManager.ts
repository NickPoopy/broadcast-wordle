/**
 * A tiny Web Audio sound engine.
 *
 * Sounds are **synthesised** at runtime (oscillator + gain envelope) rather than
 * loaded from files. This keeps the bundle small, needs no network, and works
 * offline in the installed PWA — a good fit for a facility tool.
 *
 * The AudioContext is created lazily on the first play, because browsers require
 * a user gesture before audio can start. Every play path in the game originates
 * from a keypress or click, so by the time we play, a gesture has occurred.
 */

export type SoundName = 'key' | 'delete' | 'invalid' | 'reveal' | 'win' | 'lose';

interface Tone {
  freq: number;
  /** Seconds. */
  duration: number;
  type: OscillatorType;
  /** Peak gain (0–1). Kept low; this is UI feedback, not music. */
  gain: number;
  /** Delay before this tone starts, seconds (for simple melodies). */
  delay?: number;
}

const SOUNDS: Record<SoundName, Tone[]> = {
  key: [{ freq: 220, duration: 0.03, type: 'square', gain: 0.05 }],
  delete: [{ freq: 140, duration: 0.04, type: 'square', gain: 0.05 }],
  invalid: [
    { freq: 150, duration: 0.12, type: 'sawtooth', gain: 0.06 },
    { freq: 110, duration: 0.14, type: 'sawtooth', gain: 0.06, delay: 0.08 },
  ],
  reveal: [{ freq: 330, duration: 0.06, type: 'triangle', gain: 0.05 }],
  win: [
    { freq: 523, duration: 0.12, type: 'triangle', gain: 0.08 },
    { freq: 659, duration: 0.12, type: 'triangle', gain: 0.08, delay: 0.1 },
    { freq: 784, duration: 0.18, type: 'triangle', gain: 0.08, delay: 0.2 },
  ],
  lose: [
    { freq: 300, duration: 0.16, type: 'sine', gain: 0.07 },
    { freq: 200, duration: 0.22, type: 'sine', gain: 0.07, delay: 0.14 },
  ],
};

export class SoundManager {
  private context: AudioContext | null = null;
  private enabled = false;

  /** Turn playback on/off (bound to the user setting). */
  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  get isEnabled(): boolean {
    return this.enabled;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    if (!this.context) this.context = new Ctor();
    if (this.context.state === 'suspended') void this.context.resume();
    return this.context;
  }

  /** Play a named sound. No-op when disabled or when audio is unavailable. */
  play(name: SoundName): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    for (const tone of SOUNDS[name]) {
      const start = now + (tone.delay ?? 0);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = tone.type;
      osc.frequency.setValueAtTime(tone.freq, start);
      // Quick attack, exponential decay to avoid clicks.
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(tone.gain, start + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + tone.duration);
      osc.connect(gain).connect(ctx.destination);
      osc.start(start);
      osc.stop(start + tone.duration + 0.02);
    }
  }
}

/** Shared singleton — one AudioContext for the whole app. */
export const soundManager = new SoundManager();
