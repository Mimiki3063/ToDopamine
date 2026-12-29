import type { ComplexityLevel, ComplexityPreset } from '@/types/pomodoro';

/**
 * Complexity presets, exactly as specified in CURRENT_SPEC.md:
 *
 * | Complexity | Work  | Brain dump | Break | Re-entry |
 * | simple     | 19 m  | 1 m (in work) | 5 m  | 60 s     |
 * | medium     | 24 m  | 1 m (in work) | 5 m  | 90 s     |
 * | high       | 34 m  | 1 m (in work) | 8 m  | 120 s    |
 */
export const COMPLEXITY_PRESETS: Record<ComplexityLevel, ComplexityPreset> = {
  simple: {
    id: 'simple',
    label: 'Semplice',
    description:
      'Compiti a leggero carico: 19 min di focus, 5 min di pausa, rientro di 1 min.',
    workMinutes: 19,
    brainDumpMinutes: 1,
    breakMinutes: 5,
    reEntrySeconds: 60,
  },
  medium: {
    id: 'medium',
    label: 'Media',
    description:
      'Compiti di carico medio: 24 min di focus, 5 min di pausa, rientro di 1,5 min.',
    workMinutes: 24,
    brainDumpMinutes: 1,
    breakMinutes: 5,
    reEntrySeconds: 90,
  },
  high: {
    id: 'high',
    label: 'Alta',
    description:
      'Compiti complessi: 34 min di focus, 8 min di pausa, rientro di 2 min.',
    workMinutes: 34,
    brainDumpMinutes: 1,
    breakMinutes: 8,
    reEntrySeconds: 120,
  },
};

/** Total study time options offered at IDLE, in minutes. */
export const TOTAL_TIME_OPTIONS = [60, 90, 120, 180] as const;

/**
 * Length (in minutes) of one full session loop:
 * work block (WORK + BRAIN_DUMP) + rest block (BREAK + RE_ENTRY).
 */
export function getCycleMinutes(complexity: ComplexityLevel): number {
  const preset = COMPLEXITY_PRESETS[complexity];
  return (
    preset.workMinutes +
    preset.brainDumpMinutes +
    preset.breakMinutes +
    preset.reEntrySeconds / 60
  );
}

/**
 * How many full cycles fit into the available study time:
 * N * workBlock + (N - 1) * restBlock <= totalMinutes, minimum 1.
 * The last cycle is followed by no rest, so only N - 1 rest blocks count.
 */
export function calculateTotalCycles(
  totalMinutes: number,
  complexity: ComplexityLevel
): number {
  const preset = COMPLEXITY_PRESETS[complexity];
  const workBlock = preset.workMinutes + preset.brainDumpMinutes;
  const restBlock = preset.breakMinutes + preset.reEntrySeconds / 60;
  const perCycle = workBlock + restBlock;
  if (perCycle <= 0) {
    return 1;
  }
  const maxCycles = Math.floor((totalMinutes + restBlock) / perCycle);
  return Math.max(1, maxCycles);
}