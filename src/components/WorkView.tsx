"use client";

import { useState } from "react";
import type { SaveNote } from "@/types/pomodoro";

interface WorkViewProps {
  remainingSeconds: number;
  currentCycle: number;
  totalCycles: number;
  isPaused: boolean;
  notes: SaveNote[];
  onTogglePause: () => void;
  onSkipPhase: () => void;
  onResetSession: () => void;
  onAddNote: (text: string) => void;
  onToggleNote: (id: string) => void;
}

function formatTime(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function WorkView({
  remainingSeconds,
  currentCycle,
  totalCycles,
  isPaused,
  notes,
  onTogglePause,
  onSkipPhase,
  onResetSession,
  onAddNote,
  onToggleNote,
}: WorkViewProps) {
  const [draft, setDraft] = useState("");

  const submit = () => {
    const text = draft.trim();
    if (!text) return;
    onAddNote(text);
    setDraft("");
  };

  return (
    <div className="flex flex-col gap-6 px-6 py-10 w-full max-w-md mx-auto">
      {/* Cycle badge */}
      <div className="text-center">
        <span className="inline-block rounded-full border border-emerald-400/40 bg-emerald-400/10 px-4 py-1 text-sm font-semibold text-emerald-300">
          Ciclo {currentCycle} / {totalCycles}
        </span>
      </div>

      {/* Countdown */}
      <div className="text-center">
        <div className="font-mono text-7xl font-bold tabular-nums tracking-tight text-zinc-50">
          {formatTime(remainingSeconds)}
        </div>
        <p className="mt-2 text-sm font-medium uppercase tracking-widest text-emerald-400">
          {isPaused ? "In pausa" : "Lavoro"}
        </p>
      </div>

      {/* Quick note capture */}
      <div className="flex gap-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") submit();
          }}
          placeholder="Nota veloce…"
          aria-label="Aggiungi nota"
          className="min-h-12 flex-1 rounded-xl border border-zinc-700 bg-zinc-900/60 px-4 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-emerald-400 focus:outline-none"
        />
        <button
          type="button"
          onClick={submit}
          disabled={!draft.trim()}
          className="min-h-12 rounded-xl bg-emerald-500 px-4 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400 disabled:opacity-40"
        >
          +
        </button>
      </div>

      {/* Notes list (toggleable) */}
      {notes.length > 0 && (
        <ul className="rounded-lg border border-zinc-700 bg-zinc-900/60 divide-y divide-zinc-800 overflow-hidden">
          {notes.map((note) => (
            <li key={note.id}>
              <button
                type="button"
                onClick={() => onToggleNote(note.id)}
                aria-pressed={note.done}
                className={`flex min-h-12 w-full items-center gap-2 px-4 py-2 text-left text-sm ${
                  note.done ? "text-zinc-500 line-through" : "text-zinc-200"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`shrink-0 text-base ${
                    note.done ? "text-emerald-500" : "text-zinc-600"
                  }`}
                >
                  {note.done ? "✓" : "○"}
                </span>
                {note.text}
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Actions */}
      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={onTogglePause}
          className="min-h-14 w-full rounded-xl bg-zinc-800 text-base font-semibold text-zinc-100 transition-colors hover:bg-zinc-700"
        >
          {isPaused ? "Riprendi" : "Pausa"}
        </button>
        <button
          type="button"
          onClick={onSkipPhase}
          className="min-h-12 w-full rounded-xl border border-zinc-700 bg-transparent text-sm font-semibold text-zinc-300 transition-colors hover:bg-zinc-900"
        >
          Salta fase
        </button>
        <button
          type="button"
          onClick={onResetSession}
          className="min-h-12 w-full rounded-xl border border-red-500/40 bg-transparent text-sm font-semibold text-red-400 transition-colors hover:bg-red-500/10"
        >
          Reset
        </button>
      </div>
    </div>
  );
}