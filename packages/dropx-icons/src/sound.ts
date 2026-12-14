// Soft hover sound, made with Web Audio (no audio files).
// Browsers block sound until the person clicks, taps or presses a key on the page.
// So the first such gesture unlocks the sound, and hovers after that play it.

type Ctx = AudioContext;
let ctx: Ctx | undefined;
let listening = false;
let last = 0;

function getCtx(): Ctx | undefined {
  if (typeof window === 'undefined') return undefined;
  if (ctx) return ctx;
  const C = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!C) return undefined;
  try {
    ctx = new C();
  } catch {
    return undefined;
  }
  return ctx;
}

/** Resumes audio. Call it from a click or key handler; the package also does this on the first gesture. */
export function unlockSound(): Promise<boolean> {
  const c = getCtx();
  if (!c) return Promise.resolve(false);
  if (c.state === 'running') return Promise.resolve(true);
  return c.resume().then(
    () => c.state === 'running',
    () => false,
  );
}

/** Starts listening for the first click, tap or key press, which unlocks sound. Safe to call many times. */
export function listenForSoundUnlock(): void {
  if (listening || typeof window === 'undefined') return;
  listening = true;
  const opts: AddEventListenerOptions = { capture: true, passive: true };
  const handler = () => {
    unlockSound().then((ok) => {
      if (!ok) return;
      for (const ev of ['pointerdown', 'keydown', 'touchend'] as const) window.removeEventListener(ev, handler, opts);
    });
  };
  for (const ev of ['pointerdown', 'keydown', 'touchend'] as const) window.addEventListener(ev, handler, opts);
}

/** True once the browser lets the page play sound. */
export function isSoundReady(): boolean {
  return ctx?.state === 'running';
}

/** The sound family. Each motion has its own, so a spin does not sound like a pop. */
export type SoundKind = 'tap' | 'pop' | 'spin' | 'wiggle' | 'pulse' | 'grow' | 'draw' | 'twinkle' | 'nudge';

export interface SoundOptions {
  /** 0 to 1. Default 0.5. */
  volume?: number;
  /** Which sound to play. Pass an icon's motion (for example "spin" or "nudge-r") or a SoundKind. Default "tap". */
  kind?: SoundKind | string;
  /** Moves the pitch up or down, as a multiplier. Default 1. */
  pitch?: number;
  /** Any text, such as the icon name. The same seed always gives the same small pitch change, so icons differ a little. */
  seed?: string;
}

/** Turns an icon motion such as "nudge-ur" into its sound family. */
export function soundKindFor(motion?: string): SoundKind {
  if (!motion) return 'tap';
  if (motion.startsWith('nudge')) return 'nudge';
  const kinds: SoundKind[] = ['tap', 'pop', 'spin', 'wiggle', 'pulse', 'grow', 'draw', 'twinkle'];
  return (kinds as string[]).includes(motion) ? (motion as SoundKind) : 'tap';
}

function seedShift(seed?: string): number {
  if (!seed) return 1;
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) | 0;
  // up to about two semitones either way
  return Math.pow(2, (((h >>> 0) % 9) - 4) / 24);
}

let noise: AudioBuffer | undefined;
function noiseBuffer(c: AudioContext): AudioBuffer {
  if (noise && noise.sampleRate === c.sampleRate) return noise;
  const len = Math.floor(c.sampleRate * 0.3);
  noise = c.createBuffer(1, len, c.sampleRate);
  const d = noise.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  return noise;
}

type Out = { out: GainNode; t: number; c: AudioContext };

function env(c: AudioContext, peak: number, t: number, attack: number, release: number, filter = 3400): GainNode {
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + release);
  const lp = c.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = filter;
  g.connect(lp).connect(c.destination);
  return g;
}

function tone({ c, t }: Out, peak: number, type: OscillatorType, f0: number, f1: number, at: number, dur: number, attack = 0.006, filter?: number) {
  const s = t + at;
  const g = env(c, peak, s, attack, dur, filter);
  const o = c.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(f0, s);
  if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, s + dur * 0.8);
  o.connect(g);
  o.start(s);
  o.stop(s + attack + dur + 0.02);
  return o;
}

function hiss({ c, t }: Out, peak: number, f0: number, f1: number, dur: number, q = 1.2) {
  const src = c.createBufferSource();
  src.buffer = noiseBuffer(c);
  const bp = c.createBiquadFilter();
  bp.type = 'bandpass';
  bp.Q.value = q;
  bp.frequency.setValueAtTime(f0, t);
  bp.frequency.exponentialRampToValueAtTime(f1, t + dur);
  const g = env(c, peak, t, 0.012, dur, 6000);
  src.connect(bp).connect(g);
  src.start(t);
  src.stop(t + dur + 0.05);
}

const VOICES: Record<SoundKind, (o: Out, v: number, p: number) => void> = {
  // soft wooden tap
  tap: (o, v, p) => {
    tone(o, v, 'sine', 740 * p, 460 * p, 0, 0.13);
    tone(o, v * 0.25, 'triangle', 1480 * p, 960 * p, 0, 0.06);
  },
  // bubble that rises
  pop: (o, v, p) => {
    tone(o, v, 'sine', 420 * p, 980 * p, 0, 0.11, 0.004);
    tone(o, v * 0.18, 'sine', 1960 * p, 1960 * p, 0.03, 0.05);
  },
  // quick air sweep
  spin: (o, v, p) => {
    hiss(o, v * 1.4, 700 * p, 2600 * p, 0.2, 2.2);
    tone(o, v * 0.35, 'sine', 560 * p, 840 * p, 0.02, 0.16);
  },
  // two quick wobbly notes
  wiggle: (o, v, p) => {
    tone(o, v * 0.9, 'triangle', 620 * p, 660 * p, 0, 0.07, 0.004, 2400);
    tone(o, v * 0.9, 'triangle', 700 * p, 600 * p, 0.075, 0.08, 0.004, 2400);
  },
  // low soft thump, like a heartbeat
  pulse: (o, v, p) => {
    tone(o, v * 1.5, 'sine', 210 * p, 120 * p, 0, 0.2, 0.008, 1200);
    tone(o, v * 0.4, 'sine', 420 * p, 300 * p, 0, 0.08);
  },
  // gentle rising chime
  grow: (o, v, p) => {
    tone(o, v * 0.8, 'sine', 523 * p, 523 * p, 0, 0.16);
    tone(o, v * 0.7, 'sine', 784 * p, 784 * p, 0.06, 0.2);
  },
  // pencil stroke
  draw: (o, v, p) => {
    hiss(o, v * 1.2, 2400 * p, 1400 * p, 0.16, 3);
  },
  // two small bells
  twinkle: (o, v, p) => {
    tone(o, v * 0.55, 'sine', 1319 * p, 1319 * p, 0, 0.22, 0.003, 6000);
    tone(o, v * 0.45, 'sine', 1760 * p, 1760 * p, 0.07, 0.26, 0.003, 6000);
    tone(o, v * 0.12, 'sine', 3520 * p, 3520 * p, 0.07, 0.1, 0.003, 6000);
  },
  // short tick, like a switch
  nudge: (o, v, p) => {
    tone(o, v, 'triangle', 980 * p, 520 * p, 0, 0.05, 0.002, 2800);
    tone(o, v * 0.5, 'sine', 330 * p, 260 * p, 0, 0.07, 0.003, 1600);
  },
};

/** Plays a soft hover sound. Does nothing until sound is unlocked. */
export function playSound(options: SoundOptions = {}): void {
  const c = getCtx();
  if (!c) return;
  listenForSoundUnlock();
  if (c.state !== 'running') return;
  const now = performance.now();
  if (now - last < 45) return; // fast mouse moves over a grid should not stack up
  last = now;
  const v = Math.max(0, Math.min(1, options.volume ?? 0.5)) * 0.12;
  const p = (options.pitch ?? 1) * seedShift(options.seed) * (0.985 + Math.random() * 0.03);
  try {
    VOICES[soundKindFor(options.kind)]({ out: c.createGain(), t: c.currentTime + 0.005, c }, v, p);
  } catch {
    /* sound is optional */
  }
}
