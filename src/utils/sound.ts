let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq: number, startTime: number, duration: number, volume = 0.08) {
  const ctx = getAudioContext();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, startTime);

  gain.gain.setValueAtTime(0.001, startTime);
  gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
}

export function playCuteSound(enabled: boolean, type: 'pop' | 'chime' | 'flip' = 'pop') {
  if (!enabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    if (type === 'pop') {
      playTone(1046.5, now, 0.09, 0.07); // C6
    } else if (type === 'flip') {
      playTone(783.99, now, 0.08, 0.06); // G5
    } else if (type === 'chime') {
      playTone(659.25, now, 0.14, 0.06); // E5
      playTone(783.99, now + 0.07, 0.14, 0.06); // G5
      playTone(1046.5, now + 0.14, 0.24, 0.07); // C6
    }
  } catch {
    // Ignore audio context autoplay errors
  }
}
