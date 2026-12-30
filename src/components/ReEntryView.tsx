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
  onSkipPhase: () => void;
}

function formatTime(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

/* Shared crisp white SVG props for the icon-only controls. */
const svgProps = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export default function ReEntryView({
  remainingSeconds,
  notes,
  onToggleNote,
  onDeleteNote,
  onMoveNote,
  onAddNote,
  onSkipPhase,
}: ReEntryViewProps) {
  const [draft, setDraft] = useState("");

  const submit = () => {
    if (!draft.trim()) return;
    onAddNote(draft.trim());
    setDraft("");
  };

  return (
    <div className="flex flex-col gap-5 px-6 py-8 w-full max-w-md mx-auto min-h-dvh justify-center">
      {/* Countdown */}
      <div className="text-center">
        <div className="font-mono text-5xl font-bold text-white drop-shadow-[0_0_18px_rgba(34,211,238,0.6)]">
          {formatTime(remainingSeconds)}
        </div>
      </div>

      {/* Scrollable note stack: reorder, toggle, delete */}
      <ul className="flex flex-col gap-2 overflow-y-auto max-h-[42dvh] pr-1">
        {notes.map((n) => (
          <li key={n.id} className="aero-glass flex items-center gap-1 px-2 py-1.5">
            <button
              aria-label={n.done ? "Segna da fare" : "Segna completata"}
              onClick={() => onToggleNote(n.id)}
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-all cursor-pointer ${
                n.done
                  ? "bg-emerald-400/25 text-emerald-200 border border-emerald-300/50 shadow-[0_0_12px_rgba(52,211,153,0.45)]"
                  : "text-white/60 hover:text-white hover:bg-white/10"
              }`}
            >
              <svg {...svgProps}>
                <path d="M4 12l5 5L20 6" />
              </svg>
            </button>
            <span className={`flex-1 min-w-0 truncate text-sm ${n.done ? "text-emerald-200/70 line-through" : "text-white"}`}>
              {n.text}
            </span>
            <button
              aria-label="Sposta su"
              onClick={() => onMoveNote(n.id, "up")}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
            >
              <svg {...svgProps}>
                <path d="M12 19V5m0 0l-6 6m6-6l6 6" />
              </svg>
            </button>
            <button
              aria-label="Sposta giu"
              onClick={() => onMoveNote(n.id, "down")}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
            >
              <svg {...svgProps}>
                <path d="M12 5v14m0 0l-6-6m6 6l6-6" />
              </svg>
            </button>
            <button
              aria-label="Elimina nota"
              onClick={() => onDeleteNote(n.id)}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white/50 hover:text-red-200 hover:bg-red-400/20 transition-all cursor-pointer"
            >
              <svg {...svgProps}>
                <path d="M3 6h18M8 6V4a1 1 0 011-1h6a1 1 0 011 1v2m3 0v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m5 5v6m4-6v6" />
              </svg>
            </button>
          </li>
        ))}
      </ul>

      {/* Quick add: Enter submits */}
      <div className="flex items-center gap-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          placeholder="Aggiungi nota..."
          className="flex-1 min-w-0 rounded-full bg-white/15 border border-white/30 px-4 py-2.5 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-white/60 backdrop-blur-sm transition-all"
        />
        <button aria-label="Aggiungi nota" onClick={submit} className="aero-btn">
          <svg {...svgProps}>
            <path d="M12 5v14m-7-7h14" />
          </svg>
        </button>
      </div>

      {/* Giant glossy continue button — the emotional landing */}
      <button
        onClick={onSkipPhase}
        aria-label="Pronto, riparti!"
        className="w-full min-h-14 rounded-full bg-gradient-to-b from-emerald-300/80 via-emerald-400/70 to-emerald-500/60 border border-white/60 backdrop-blur-md shadow-[0_8px_32px_rgba(16,185,129,0.4),inset_0_1px_0_rgba(255,255,255,0.7)] text-white font-bold text-lg tracking-wide transition-all hover:from-emerald-200/80 hover:via-emerald-300/70 hover:to-emerald-400/60 hover:shadow-[0_8px_40px_rgba(16,185,129,0.6),inset_0_1px_0_rgba(255,255,255,0.8)] active:scale-[0.97] cursor-pointer"
      >
        Pronto, riparti!
      </button>
    </div>
  );
}