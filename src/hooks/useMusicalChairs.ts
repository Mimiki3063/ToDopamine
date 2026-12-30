'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { playMusicStopSfx } from '@/lib/audio';
import { toggleMediaPlayback } from '@/lib/mediaBridge';
import { usePomodoroNotes } from '@/hooks/usePomodoroNotes';

export type ChairsPhase = 'IDLE' | 'PLAYING' | 'CHECK_IN' | 'MICRO_BREAK';
export type ChairsRange = 'test' | 'short' | 'medium';

/** Inclusive round-duration bounds per range, in milliseconds. */
const RANGE_MS: Record<ChairsRange, [number, number]> = {
  test: [15_000, 30_000],
  short: [5 * 60_000, 10 * 60_000],
  medium: [8 * 60_000, 15 * 60_000],
};
const MICRO_BREAK_MS = 45_000;
const MICRO_BREAK_TEST_MS = 10_000;
const TICK_MS = 250;

function randomDurationMs(r: ChairsRange): number {
  const [min, max] = RANGE_MS[r];
  return Math.round(min + Math.random() * (max - min));
}

/**
 * "Gioco delle Sedie" (musical chairs) round flow:
 * PLAYING (hidden timer + music) -> CHECK_IN (wait for the user) ->
 * MICRO_BREAK (visible countdown) -> next PLAYING round, forever until
 * stopped. All timing is Date.now()-based so the countdown stays accurate
 * even if ticks are throttled.
 */
export function useMusicalChairs() {
  const [phase, setPhase] = useState<ChairsPhase>('IDLE');
  const [range, setRange] = useState<ChairsRange>('short');
  const [roundsCompleted, setRoundsCompleted] = useState(0);
  const [breakRemainingSeconds, setBreakRemainingSeconds] = useState(0);

  // Refs mirror the state so the 250ms tick never reads stale values.
  const phaseRef = useRef<ChairsPhase>('IDLE');
  const rangeRef = useRef<ChairsRange>('short');
  const deadlineRef = useRef(0);

  const { notes, addNote, toggleNote, deleteNote } =
    usePomodoroNotes(roundsCompleted);

  /** Start a new PLAYING round with a random duration for the range. */
  const startPlayingRound = useCallback((r: ChairsRange) => {
    const dur = randomDurationMs(r);
    rangeRef.current = r;
    deadlineRef.current = Date.now() + dur;
    phaseRef.current = 'PLAYING';
    setRange(r);
    setPhase('PLAYING');
    setBreakRemainingSeconds(Math.ceil(dur / 1000));
    void toggleMediaPlayback();
  }, []);

  /** Move from MICRO_BREAK (or a skip) into the next PLAYING round. */
  const finishBreak = useCallback(() => {
    startPlayingRound(rangeRef.current);
  }, [startPlayingRound]);

  const startRound = useCallback(
    (r: ChairsRange) => {
      startPlayingRound(r);
    },
    [startPlayingRound],
  );

  const finishCheckIn = useCallback(() => {
    const dur =
      rangeRef.current === 'test' ? MICRO_BREAK_TEST_MS : MICRO_BREAK_MS;
    deadlineRef.current = Date.now() + dur;
    phaseRef.current = 'MICRO_BREAK';
    setPhase('MICRO_BREAK');
    setBreakRemainingSeconds(Math.ceil(dur / 1000));
  }, []);

  const skipMicroBreak = useCallback(() => {
    finishBreak();
  }, [finishBreak]);

  const stopSession = useCallback(() => {
    if (phaseRef.current === 'PLAYING') void toggleMediaPlayback();
    deadlineRef.current = 0;
    phaseRef.current = 'IDLE';
    setPhase('IDLE');
    setBreakRemainingSeconds(0);
  }, []);

  // Single 250ms tick: drives PLAYING and MICRO_BREAK countdowns.
  useEffect(() => {
    const id = window.setInterval(() => {
      const current = phaseRef.current;
      if (current !== 'PLAYING' && current !== 'MICRO_BREAK') return;

      const remainingMs = deadlineRef.current - Date.now();
      if (remainingMs > 0) {
        setBreakRemainingSeconds(Math.ceil(remainingMs / 1000));
        return;
      }

      if (current === 'PLAYING') {
        // Round over: stop the music, play the tape-stop SFX, check in.
        void toggleMediaPlayback();
        playMusicStopSfx();
        deadlineRef.current = 0;
        phaseRef.current = 'CHECK_IN';
        setPhase('CHECK_IN');
        setBreakRemainingSeconds(0);
        setRoundsCompleted((c) => c + 1);
      } else {
        finishBreak();
      }
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, [finishBreak]);

  return {
    phase,
    range,
    roundsCompleted,
    breakRemainingSeconds,
    notes,
    startRound,
    finishCheckIn,
    skipMicroBreak,
    stopSession,
    addNote,
    toggleNote,
    deleteNote,
  };
}