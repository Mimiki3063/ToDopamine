"use client";

import { useState } from "react";

import type { SaveNote } from "@/types/pomodoro";

interface ReEntryViewProps {
  remainingSeconds: number;
  notes: SaveNote[];
  onToggleNote: (id: string) => void;
  onDeleteNote: (id: string) => void;
  onMoveNote: (id: string, direction: "up" | "down") => void;
  onAddNote: (text: string) => void;
  onRestart: () => void;
}

function formatTime(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function ReEntryView({
  remainingSeconds,
  notes,
  onToggleNote,
  onDeleteNote,
  onMoveNote,
  onAddNote,
  onRestart,
}: ReEntryViewProps) {
  const [draft, setDraft] = useState("");

  const handleAdd = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    onAddNote(trimmed);
    setDraft("");
  };

  return (
    <div className="flex flex-col gap-5 px-6 py-10 w-full max-w-md mx-auto min-h-dvh justify-center">
      {/* Countdown */}
      <div className="text-center">
        <div className="font-mono text-7xl font-bold tabular-nums tracking-tight text-emerald-300">
          {formatTime(remainingSeconds)}
        </div>
        <p className="mt-3 text-sm text-zinc-300">
          Bentornato! Rileggi i tuoi appunti e rimetti in ordine le priorit&agrave;
          prima di ripartire.
        </p>
      </div>

      {/* Interactive notes list */}
      {notes.length > 0 && (
        <ul className="rounded-lg border border-emerald-400/30 bg-zinc-900/60 divide-y divide-zinc-800 overflow-hidden">
          {notes.map((note) => (
            <li
              key={note.id}
              className="flex items-center gap-2 px-3 py-2 text-sm"
            >
              <button
                type="button"
                onClick={() => onToggleNote(note.id)}
                aria-label={note.done ? "Segna come da fare" : "Segna come fatto"}
                className={`min-h-12 min-w-12 shrink-0 rounded-md text-base ${
                  note.done ? "text-emerald-400" : "text-zinc-500"
                }`}
              >
                {note.done ? "\u2611" : "\u2610"}
              </button>
              <span
                className={`flex-1 ${
                  note.done ? "text-zinc-500 line-through" : "text-zinc-200"
                }`}
              >
                {note.text}
              </span>
              <button
                type="button"
                onClick={() => onMoveNote(note.id, "up")}
                aria-label="Sposta su"
                className="min-h-12 min-w-12 shrink-0 rounded-md text-zinc-400 hover:text-emerald-300"
              >
                &#9650;
              </button>
              <button
                type="button"
                onClick={() => onMoveNote(note.id, "down")}
                aria-label="Sposta gi&ugrave;"
                className="min-h-12 min-w-12 shrink-0 rounded-md text-zinc-400 hover:text-emerald-300"
              >
                &#9660;
              </button>
              <button
                type="button"
                onClick={() => onDeleteNote(note.id)}
                aria-label="Elimina nota"
                className="min-h-12 min-w-12 shrink-0 rounded-md text-zinc-500 hover:text-red-400"
              >
                &#10005;
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Quick add */}
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          handleAdd();
        }}
      >
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleAdd();
            }
          }}
          placeholder="Aggiungi un promemoria..."
          className="min-h-12 flex-1 rounded-xl border border-zinc-700 bg-zinc-900 px-4 text-base text-zinc-100 placeholder:text-zinc-500 focus:border-emerald-400 focus:outline-none"
        />
        <button
          type="submit"
          className="min-h-12 min-w-12 rounded-xl bg-emerald-500 text-lg font-bold text-emerald-950 hover:bg-emerald-400"
        >
          +
        </button>
      </form>

      {/* Giant restart button */}
      <button
        type="button"
        onClick={onRestart}
        className="min-h-16 w-full rounded-2xl bg-emerald-400 text-xl font-extrabold text-emerald-950 transition-colors hover:bg-emerald-300"
      >
        Pronto, riparti!
      </button>
    </div>
  );
}