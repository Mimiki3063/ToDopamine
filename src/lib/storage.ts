'use client';

import type { ComplexityLevel, SaveNote, SessionConfig } from '@/types/pomodoro';

/**
 * SSR-safe localStorage helpers for notes and the last used configuration.
 * Every access is guarded with `typeof window !== 'undefined'` and wrapped
 * in try/catch so private-mode or full-storage scenarios fail silently.
 */

const STORAGE_KEY = 'adhd_pomodoro_v1_state';
const CONFIG_KEY = 'adhd_pomodoro_v1_last_config';

/** The subset of SessionConfig persisted between visits. */
export type PersistedSessionConfig = Pick<
  SessionConfig,
  'totalMinutes' | 'complexity'
>;

/** True when localStorage is available in this runtime. */
function canUseStorage(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

/** Read the persisted state object, or null when unavailable/invalid. */
function readState(): Record<string, unknown> | null {
  if (!canUseStorage()) {
    return null;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
      return null;
    }
    return parsed as Record<string, unknown>;
  } catch {
    return null;
  }
}

/** Write the persisted state object, failing silently on errors. */
function writeState(state: Record<string, unknown>): void {
  if (!canUseStorage()) {
    return;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Quota or privacy-mode errors are ignored: state is best-effort.
  }
}

/** Persist the user's notes to localStorage. */
export function saveNotes(notes: SaveNote[]): void {
  const state = readState() ?? {};
  state.notes = notes;
  writeState(state);
}

/** Load the user's notes; always returns an array (empty when none). */
export function loadNotes(): SaveNote[] {
  const notes = readState()?.notes;
  if (!Array.isArray(notes)) {
    return [];
  }
  return notes.filter((note): note is SaveNote => {
    return (
      typeof note === 'object' &&
      note !== null &&
      typeof (note as SaveNote).id === 'string' &&
      typeof (note as SaveNote).text === 'string' &&
      typeof (note as SaveNote).done === 'boolean' &&
      typeof (note as SaveNote).createdAtCycle === 'number'
    );
  });
}

/** Remove the persisted notes (keeps any other persisted fields, e.g. config). */
export function clearNotes(): void {
  const state = readState() ?? {};
  delete state.notes;
  writeState(state);
}

/** Persist the last session configuration chosen at IDLE. */
export function saveLastConfig(
  config: PersistedSessionConfig
): void {
  const state = readState() ?? {};
  state.lastConfig = config;
  writeState(state);
}

/**
 * Load the last session configuration; returns null when nothing
 * was saved or the stored value is invalid.
 */
export function loadLastConfig(): PersistedSessionConfig | null {
  const lastConfig = readState()?.lastConfig;
  if (
    typeof lastConfig !== 'object' ||
    lastConfig === null
  ) {
    return null;
  }

  const { totalMinutes, complexity } = lastConfig as Partial<
    PersistedSessionConfig
  >;

  if (typeof totalMinutes !== 'number' || !Number.isFinite(totalMinutes)) {
    return null;
  }

  const validComplexities: ComplexityLevel[] = ['simple', 'medium', 'high'];
  if (
    typeof complexity !== 'string' ||
    !validComplexities.includes(complexity as ComplexityLevel)
  ) {
    return null;
  }

  return { totalMinutes, complexity: complexity as ComplexityLevel };
}