'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { calculateTotalCycles } from '@/lib/presets';
import {
  TIMED_PHASES,
  chimeForPhase,
  nextPhase,
  phaseDurationSeconds,
} from '@/lib/pomodoroFSM';
import { usePomodoroNotes } from '@/hooks/usePomodoroNotes';
import type { ComplexityLevel, SessionPhase } from '@/types/pomodoro';

const TICK_MS = 250;

/**
 * Pomodoro FSM hook: timestamp-based countdown, automatic phase transitions
 * with chimes, pause/resume, and note management (delegated to usePomodoroNotes).
 */
export function usePomodoroFSM() {
  const [phase, setPhase] = useState<SessionPhase>('IDLE');
  const [totalMinutes, setTotalMinutes] = useState(60);
  const [complexity, setComplexity] = useState<ComplexityLevel>('medium');
  const [currentCycle, setCurrentCycle] = useState(1);
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [totalFocusedSeconds, setTotalFocusedSeconds] = useState(0);

  const { notes, addNote, toggleNote, deleteNote, moveNote, resetNotes } =
    usePomodoroNotes(currentCycle);

  const totalCycles = useMemo(
    () => calculateTotalCycles(totalMinutes, complexity),
    [totalMinutes, complexity],
  );

  // End timestamp of the current phase (ms since epoch), and mirrors of
  // values read inside the interval tick to avoid stale closures.
  const targetEndRef = useRef(0);
  const remainingRef = useRef(0);
  const focusedRef = useRef(0);
  const lastTickRef = useRef(0);

  useEffect(() => {
    remainingRef.current = remainingSeconds;
  }, [remainingSeconds]);

  /** Move to the next phase (or COMPLETED), chime, and (re)arm the timer. */
  const advancePhase = useCallback(() => {
    const next = nextPhase(phase, currentCycle, totalCycles);
    if (!next) return;
    if (phase === 'RE_ENTRY') setCurrentCycle((c) => c + 1);
    chimeForPhase(next)?.();
    if (next === 'COMPLETED') {
      setPhase('COMPLETED');
      setRemainingSeconds(0);
      return;
    }
    const duration = phaseDurationSeconds(next, complexity);
    targetEndRef.current = Date.now() + duration * 1000;
    lastTickRef.current = Date.now();
    setPhase(next);
    setRemainingSeconds(duration);
  }, [phase, currentCycle, totalCycles, complexity]);

  // Countdown: derive remaining time from the target timestamp each tick so
  // background tabs don't drift.
  useEffect(() => {
    if (isPaused || !TIMED_PHASES.includes(phase)) return;
    lastTickRef.current = Date.now();
    const interval = setInterval(() => {
      const now = Date.now();
      const left = Math.max(
        0,
        Math.ceil((targetEndRef.current - now) / 1000),
      );
      setRemainingSeconds(left);

      // Accumulate focused seconds during WORK and its BRAIN_DUMP tail.
      if (phase === 'WORK' || phase === 'BRAIN_DUMP') {
        focusedRef.current += (now - lastTickRef.current) / 1000;
        lastTickRef.current = now;
        setTotalFocusedSeconds(Math.round(focusedRef.current));
      }

      if (left <= 0) advancePhase();
    }, TICK_MS);
    return () => clearInterval(interval);
  }, [isPaused, phase, advancePhase]);

  const startSession = useCallback((minutes: number, level: ComplexityLevel) => {
    const duration = phaseDurationSeconds('WORK', level);
    targetEndRef.current = Date.now() + duration * 1000;
    lastTickRef.current = Date.now();
    focusedRef.current = 0;
    setTotalMinutes(minutes);
    setComplexity(level);
    setCurrentCycle(1);
    setTotalFocusedSeconds(0);
    setRemainingSeconds(duration);
    setPhase('WORK');
    setIsPaused(false);
    resetNotes();
  }, [resetNotes]);

  const togglePause = useCallback(() => {
    setIsPaused((prev) => {
      if (!prev) return true;
      // Resume: re-arm the target from the seconds left at pause time.
      targetEndRef.current = Date.now() + remainingRef.current * 1000;
      lastTickRef.current = Date.now();
      return false;
    });
  }, []);

  const skipPhase = useCallback(() => {
    if (TIMED_PHASES.includes(phase)) advancePhase();
  }, [phase, advancePhase]);

  const resetSession = useCallback(() => {
    setPhase('IDLE');
    setCurrentCycle(1);
    setRemainingSeconds(0);
    setIsPaused(false);
    focusedRef.current = 0;
    setTotalFocusedSeconds(0);
  }, []);

  return {
    phase,
    totalMinutes,
    complexity,
    totalCycles,
    currentCycle,
    remainingSeconds,
    isPaused,
    notes,
    totalFocusedSeconds,
    startSession,
    togglePause,
    skipPhase,
    resetSession,
    addNote,
    toggleNote,
    deleteNote,
    moveNote,
  };
}