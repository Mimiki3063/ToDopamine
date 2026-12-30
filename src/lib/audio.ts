'use client';

// Gentle synthesized chimes via the Web Audio API: zero external audio
// files, no dependencies, every call fails silently so chimes never crash
// the app or interrupt background music/videos.
let audioContext: AudioContext | null = null;

/** Lazily create (or resume) the shared AudioContext, or null if blocked. */
function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;

  try {
    if (!audioContext) {
      const Ctor =
        window.AudioContext ??
        (window as Window & { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctor) return null;
      audioContext = new Ctor();
    }
    if (audioContext.state === 'suspended') {
      // Best-effort resume; ignore rejections from autoplay policies.
      void audioContext.resume().catch(() => undefined);
    }
    return audioContext;
  } catch {
    return null;
  }
}

/** Play a soft single tone. Returns silently when audio is unavailable. */
function playTone(freq: number, startDelaySeconds: number, durationSeconds: number, peakVolume = 0.12): void {
  const context = getAudioContext();
  if (!context) return;

  try {
    const startTime = context.currentTime + Math.max(0, startDelaySeconds);
    const endTime = startTime + durationSeconds;

    // Warm, soft timbre: triangle with a gentle low-pass filter.
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const filter = context.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 2400;
    oscillator.type = 'triangle';
    oscillator.frequency.value = freq;

    // Smooth attack/decay envelope to keep the chime gentle.
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(peakVolume, startTime + 0.04);
    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      Math.max(startTime + 0.08, endTime)
    );
    oscillator.connect(filter);
    filter.connect(gain);
    gain.connect(context.destination);
    oscillator.start(startTime);
    oscillator.stop(endTime);
  } catch {
    // Silent failure: never let audio problems break the session flow.
  }
}

/** Soft warm two-note chime: the last minute of work (BRAIN_DUMP ahead). */
export function playBrainDumpChime(): void {
  playTone(523.25, 0, 0.25); // C5
  playTone(659.25, 0.18, 0.4); // E5, warm two-note figure
}

/** Gentle descending tone: signals the break start (full rest). */
export function playBreakStartChime(): void {
  playTone(440, 0, 0.25); // A4
  playTone(329.63, 0.2, 0.45); // E4, calm descending fall
}

/** Soft ascending chime: wakes the user from break for re-entry. */
export function playReEntryChime(): void {
  playTone(587.33, 0, 0.2); // D5
  playTone(739.99, 0.16, 0.25); // F#5
  playTone(880, 0.32, 0.5); // A5, soft rising wake-up
}

/** Bright water bubble pop for UI moments (task add, checkbox tap). */
export function playBubblePop(): void {
  const context = getAudioContext();
  if (!context) return;

  try {
    const startTime = context.currentTime;
    // Fast upward sine sweep: the "bloop" of a soap bubble popping.
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(280, startTime);
    oscillator.frequency.exponentialRampToValueAtTime(900, startTime + 0.065);
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(0.1, startTime + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.065);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(startTime);
    oscillator.stop(startTime + 0.08);

    // Tiny soft click layered on top for the pop transient.
    const click = context.createOscillator();
    const clickGain = context.createGain();
    click.type = 'square';
    click.frequency.setValueAtTime(2200, startTime);
    clickGain.gain.setValueAtTime(0.02, startTime);
    clickGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.02);
    click.connect(clickGain);
    clickGain.connect(context.destination);
    click.start(startTime);
    click.stop(startTime + 0.025);
  } catch {
    // Silent failure: the pop is a nice-to-have and must never break flow.
  }
}

/**
 * Playful "tape stop" slide for when the music must stop (musical chairs):
 * sweeps down from ~600 Hz to ~140 Hz over 220 ms, then fails silently.
 */
export function playMusicStopSfx(): void {
  const context = getAudioContext();
  if (!context) return;

  try {
    const startTime = context.currentTime;
    const duration = 0.22;
    // Descending sawtooth sweep: playful tape-stop feel.
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = 'sawtooth';
    oscillator.frequency.setValueAtTime(600, startTime);
    oscillator.frequency.exponentialRampToValueAtTime(140, startTime + duration);
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(0.08, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(startTime);
    oscillator.stop(startTime + duration + 0.02);
  } catch {
    // Silent failure: never let audio problems break the session flow.
  }
}