let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    void sharedAudioCtx.resume();
  }
  return sharedAudioCtx;
}

export function unlockWorkoutAudio(): void {
  getAudioContext();
}

function playTone(freq: number, durationSec: number, startDelaySec = 0, gainPeak = 0.14): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + startDelaySec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + durationSec + 0.02);
}

export function playCountdownTick(): void {
  playTone(660, 0.09, 0, 0.12);
}

export function playPhaseTransition(nextPhase: 'work' | 'rest'): void {
  if (nextPhase === 'rest') {
    playTone(587.33, 0.12, 0, 0.14);
    playTone(440, 0.18, 0.12, 0.14);
  } else {
    playTone(523.25, 0.11, 0, 0.15);
    playTone(783.99, 0.18, 0.11, 0.16);
  }
}

export function playWorkoutComplete(): void {
  playTone(523.25, 0.12, 0, 0.15);
  playTone(659.25, 0.12, 0.12, 0.15);
  playTone(783.99, 0.28, 0.24, 0.17);
}
