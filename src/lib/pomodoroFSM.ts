import { COMPLEXITY_PRESETS } from '@/lib/presets';
import {
  playBrainDumpChime,
  playBreakStartChime,
  playReEntryChime,
} from '@/lib/audio';
import type { SessionPhase, ComplexityLevel } from '@/types/pomodoro';

/** Phases that run on a countdown timer. */
export const TIMED_PHASES: SessionPhase[] = [
  'WORK',
  'BRAIN_DUMP',
  'BREAK',
  'RE_ENTRY',
];

/** Duration (seconds) of each timed phase, per complexity preset. */
export function phaseDurationSeconds(
  phase: SessionPhase,
  complexity: ComplexityLevel,
): number {
  const {
    workMinutes,
    brainDumpMinutes,
    breakMinutes,
    reEntrySeconds,
  } = COMPLEXITY_PRESETS[complexity];
  switch (phase) {
    case 'WORK':
      // The full workMinutes; the brain dump adds time on top.
      return workMinutes * 60;
    case 'BRAIN_DUMP':
      return brainDumpMinutes * 60;
    case 'BREAK':
      return breakMinutes * 60;
    case 'RE_ENTRY':
      return reEntrySeconds;
    default:
      return 0;
  }
}

/** FSM: which phase follows which (null = terminal / no auto-advance). */
export function nextPhase(
  current: SessionPhase,
  cycle: number,
  totalCycles: number,
): SessionPhase | null {
  switch (current) {
    case 'WORK':
      return 'BRAIN_DUMP';
    case 'BRAIN_DUMP':
      return cycle >= totalCycles ? 'COMPLETED' : 'BREAK';
    case 'BREAK':
      return 'RE_ENTRY';
    case 'RE_ENTRY':
      return 'WORK';
    default:
      return null;
  }
}

/** Chime to play when entering a phase (null = none). */
export function chimeForPhase(
  phase: SessionPhase,
): (() => void) | null {
  switch (phase) {
    case 'BRAIN_DUMP':
      return playBrainDumpChime;
    case 'BREAK':
      return playBreakStartChime;
    case 'RE_ENTRY':
      return playReEntryChime;
    default:
      return null;
  }
}