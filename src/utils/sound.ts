let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    audioCtx = new AudioCtx();
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume();
  }
  return audioCtx;
}

function playTone(frequency: number, duration: number, type: OscillatorType, gainPeak: number, delay = 0): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playTapSound(muted: boolean): void {
  if (muted) return;
  playTone(587.33, 0.08, 'sine', 0.045, 0);
}

export function playCoinSound(muted: boolean): void {
  if (muted) return;
  playTone(783.99, 0.11, 'triangle', 0.06, 0);
  playTone(1046.5, 0.18, 'sine', 0.065, 0.06);
}

export function playCorrectSound(muted: boolean): void {
  if (muted) return;
  playTone(523.25, 0.14, 'triangle', 0.07, 0);
  playTone(659.25, 0.15, 'triangle', 0.07, 0.07);
  playTone(783.99, 0.24, 'sine', 0.075, 0.14);
}

export function playWrongSound(muted: boolean): void {
  if (muted) return;
  playTone(233.08, 0.13, 'sine', 0.06, 0);
  playTone(196.0, 0.17, 'sine', 0.055, 0.07);
}

export function playStageClearSound(muted: boolean): void {
  if (muted) return;
  playTone(523.25, 0.15, 'triangle', 0.065, 0);
  playTone(659.25, 0.15, 'triangle', 0.065, 0.09);
  playTone(783.99, 0.16, 'triangle', 0.065, 0.18);
  playTone(1046.5, 0.36, 'sine', 0.08, 0.27);
}
