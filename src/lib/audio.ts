'use client';

/**
 * Gentle synthesized chimes via the native Web Audio API.
 * - Zero external audio files, no external dependencies.
 * - The AudioContext is lazily created on first user-triggered playback
 *   and resumed if suspended by autoplay policies.
 * - Every call fails silently: chimes are a nice-to-have and must never
 *   crash the app or interrupt background music/videos.
 */

let audioContext: AudioContext | null = null;

/** Lazily create (or resume) the shared AudioContext, or null if blocked. */
function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    if (!audioContext) {
      const Ctor =
        window.AudioContext ??
        (window as Window & { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctor) {
        return null;
      }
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

/**
 * Play a soft single tone. Returns silently when audio is unavailable,
 * so chimes never interfere with background music or videos.
 */
function playTone(
  frequency: number,
  startDelaySeconds: number,
  durationSeconds: number,
  peakVolume = 0.12
): void {
  const context = getAudioContext();
  if (!context) {
    return;
  }

  try {
    const startTime = context.currentTime + Math.max(0, startDelaySeconds);
    const endTime = startTime + durationSeconds;

    const oscillator = context.createOscillator();
    const gain = context.createGain();

    // Warm, soft timbre: triangle with a gentle low-pass filter.
    const filter = context.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 2400;

    oscillator.type = 'triangle';
    oscillator.frequency.value = frequency;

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

/**
 * Soft warm two-note chime: signals the last minute of work
 * (BRAIN_DUMP is about to start).
 */
export function playBrainDumpChime(): void {
  playTone(523.25, 0, 0.25); // C5
  playTone(659.25, 0.18, 0.4); // E5, warm two-note figure
}

/**
 * Gentle descending tone: signals the break start (full rest).
 */
export function playBreakStartChime(): void {
  playTone(440, 0, 0.25); // A4
  playTone(329.63, 0.2, 0.45); // E4, calm descending fall
}

/**
 * Soft ascending chime: wakes the user from break for re-entry.
 */
export function playReEntryChime(): void {
  playTone(587.33, 0, 0.2); // D5
  playTone(739.99, 0.16, 0.25); // F#5
  playTone(880, 0.32, 0.5); // A5, soft rising wake-up
}