/**
 * Core domain types for the ADHD Study Pomodoro (Save & Load State v0.1).
 * Strict FSM phases as defined in CURRENT_SPEC.md / AI_Rules.md.
 */

/** Finite State Machine phases driving the session. */
export type SessionPhase =
  | 'IDLE'
  | 'WORK'
  | 'BRAIN_DUMP'
  | 'BREAK'
  | 'RE_ENTRY'
  | 'COMPLETED';

/** Task complexity levels available in the setup screen. */
export type ComplexityLevel = 'simple' | 'medium' | 'high';

/** Duration configuration for a single complexity preset. */
export interface ComplexityPreset {
  /** Machine-readable key, matches `ComplexityLevel`. */
  id: ComplexityLevel;
  /** Italian UI label (e.g. "Semplice"). */
  label: string;
  /** Short Italian description shown in the setup screen. */
  description: string;
  /** Full work block in minutes (the brain dump happens in its last minute). */
  workMinutes: number;
  /** Brain dump duration in minutes (last minute of the work block). */
  brainDumpMinutes: number;
  /** Full rest break in minutes. */
  breakMinutes: number;
  /** Re-entry / load state duration in seconds. */
  reEntrySeconds: number;
}

/** A note written during BRAIN_DUMP or added at RE_ENTRY. */
export interface SaveNote {
  id: string;
  text: string;
  done: boolean;
  /** Session cycle (1-based) in which the note was created. */
  createdAtCycle: number;
}

/** User-selected session parameters, finalized at IDLE. */
export interface SessionConfig {
  totalMinutes: number;
  complexity: ComplexityLevel;
  totalCycles: number;
}

/** Full session runtime state managed by the FSM hook. */
export interface SessionState {
  phase: SessionPhase;
  config: SessionConfig;
  /** 1-based index of the cycle currently being worked on. */
  currentCycle: number;
  /** Seconds left in the current phase, derived from `Date.now()` timestamps. */
  remainingSeconds: number;
  isPaused: boolean;
  notes: SaveNote[];
  /** Cumulative seconds spent in WORK (and work-tail BRAIN_DUMP) phases. */
  totalFocusedSeconds: number;
}