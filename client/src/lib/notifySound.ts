let audioCtx: AudioContext | null = null;

// Browsers block audio until a user gesture has occurred. Call this from a
// click handler (e.g. the Start button) so the context is unlocked before
// we need to play the end-of-timer chime automatically.
export function primeAudio() {
  if (!audioCtx) {
    audioCtx = new AudioContext();
  }
  if (audioCtx.state === "suspended") {
    void audioCtx.resume();
  }
}

export function playChime() {
  if (!audioCtx) return;
  const ctx = audioCtx;
  const now = ctx.currentTime;

  for (const offset of [0, 0.22]) {
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = 880;
    gain.gain.setValueAtTime(0.0001, now + offset);
    gain.gain.exponentialRampToValueAtTime(0.25, now + offset + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.2);
    oscillator.connect(gain).connect(ctx.destination);
    oscillator.start(now + offset);
    oscillator.stop(now + offset + 0.22);
  }
}
