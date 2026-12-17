let audioCtx: AudioContext | null = null;
let sfxEnabled = true;

export function setSfxEnabled(enabled: boolean): void {
  sfxEnabled = enabled;
}

export function isSfxEnabled(): boolean {
  return sfxEnabled;
}

function getContext(): AudioContext | null {
  if (!sfxEnabled || typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!audioCtx) {
    audioCtx = new Ctor();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType,
  gainPeak: number,
  delay = 0
): void {
  const ctx = getContext();
  if (!ctx) return;
  try {
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.exponentialRampToValueAtTime(gainPeak, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  } catch {
    // Audio playback can be blocked before first user gesture; fail silently.
  }
}

export function playTapPop(): void {
  playTone(520, 0.055, 'sine', 0.06);
}

export function playCorrectChime(): void {
  playTone(523.25, 0.14, 'triangle', 0.11, 0);
  playTone(659.25, 0.16, 'triangle', 0.11, 0.08);
  playTone(783.99, 0.22, 'triangle', 0.1, 0.16);
}

export function playWrongThud(): void {
  playTone(230, 0.14, 'sawtooth', 0.05, 0);
  playTone(185, 0.18, 'sawtooth', 0.05, 0.1);
}

export function playVictoryChord(): void {
  playTone(523.25, 0.18, 'triangle', 0.1, 0);
  playTone(659.25, 0.18, 'triangle', 0.1, 0.09);
  playTone(783.99, 0.22, 'triangle', 0.1, 0.18);
  playTone(1046.5, 0.36, 'triangle', 0.12, 0.27);
}
