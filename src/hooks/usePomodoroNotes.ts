'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { clearNotes, loadNotes, saveNotes } from '@/lib/storage';
import type { SaveNote } from '@/types/pomodoro';

/**
 * Notes state for the Pomodoro session: load/persist via localStorage and
 * CRUD + reorder actions. `currentCycle` tags new notes with their cycle.
 */
export function usePomodoroNotes(currentCycle: number) {
  const [notes, setNotes] = useState<SaveNote[]>([]);

  // Ref mirrors state so addNote reads the latest cycle without stale closures.
  const currentCycleRef = useRef(currentCycle);
  currentCycleRef.current = currentCycle;

  // Load persisted notes once on mount (SSR-safe via storage helpers).
  useEffect(() => {
    setNotes(loadNotes());
  }, []);

  // Persist notes on every change.
  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  const addNote = useCallback((text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setNotes((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        text: trimmed,
        done: false,
        createdAtCycle: currentCycleRef.current,
      },
    ]);
  }, []);

  const toggleNote = useCallback((id: string) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, done: !n.done } : n)),
    );
  }, []);

  const deleteNote = useCallback((id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const moveNote = useCallback((id: string, direction: 'up' | 'down') => {
    setNotes((prev) => {
      const idx = prev.findIndex((n) => n.id === id);
      if (idx === -1) return prev;
      const target = direction === 'up' ? idx - 1 : idx + 1;
      if (target < 0 || target >= prev.length) return prev;
      const next = [...prev];
      [next[idx], next[target]] = [next[target], next[idx]];
      return next;
    });
  }, []);

  /** Clear all notes (state + persistence) for a fresh session. */
  const resetNotes = useCallback(() => {
    setNotes([]);
    clearNotes();
  }, []);

  return { notes, addNote, toggleNote, deleteNote, moveNote, resetNotes };
}