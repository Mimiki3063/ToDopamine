"use client";

import { useState } from "react";

import type { SaveNote } from "@/types/pomodoro";

interface BrainDumpViewProps {
  remainingSeconds: number;
  notes: SaveNote[];
  onAddNote: (text: string) => void;
  onSkipPhase: () => void;
}

function formatTime(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function BrainDumpView({
  remainingSeconds,
  notes,
  onAddNote,
  onSkipPhase,
}: BrainDumpViewProps) {
  const [draft, setDraft] = useState("");

  const handleAdd = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    onAddNote(trimmed);
    setDraft("");
  };

  return (
    <div className="flex flex-col gap-6 px-6 py-10 w-full max-w-md mx-auto min-h-dvh justify-center">
      {/* Countdown */}
      <div className="text-center">
        <div className="font-mono text-7xl font-bold tabular-nums tracking-tight text-amber-100">
          {formatTime(remainingSeconds)}
        </div>
        <p className="mt-3 text-sm text-amber-300/90">
          Fermati un attimo: scrivi cosa stavi facendo e il primo micro-passo
          al rientro.
        </p>
      </div>

      {/* Quick note input */}
      <form
        className="flex flex-col gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          handleAdd();
        }}
      >
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleAdd();
            }
          }}
          rows={3}
          placeholder="Stavo lavorando su... prossimo passo: ..."
          className="min-h-24 w-full resize-none rounded-xl border border-amber-400/40 bg-amber-100/10 px-4 py-3 text-base text-amber-50 placeholder:text-amber-200/50 focus:border-amber-300 focus:outline-none"
        />
        <button
          type="submit"
          className="min-h-14 w-full rounded-xl bg-amber-400 text-base font-bold text-amber-950 transition-colors hover:bg-amber-300"
        >
          Aggiungi
        </button>
      </form>

      {/* Notes written so far (read-only preview) */}
      {notes.length > 0 && (
        <ul className="rounded-lg border border-amber-400/30 bg-amber-100/5 divide-y divide-amber-400/20 overflow-hidden">
          {notes.map((note) => (
            <li key={note.id} className="px-4 py-2 text-sm text-amber-100">
              {note.text}
            </li>
          ))}
        </ul>
      )}

      {/* Skip to pause */}
      <button
        type="button"
        onClick={onSkipPhase}
        className="min-h-12 w-full rounded-xl border border-amber-400/40 bg-transparent text-sm font-semibold text-amber-200 transition-colors hover:bg-amber-400/10"
      >
        Vai in Pausa
      </button>
    </div>
  );
}