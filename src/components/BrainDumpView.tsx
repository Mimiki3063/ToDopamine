"use client";

import { useState } from "react";

import type { SaveNote } from "@/types/pomodoro";

interface BrainDumpViewProps {
  remainingSeconds: number;
  notes: SaveNote[];
  onAddNote: (text: string) => void;
  onSkipPhase: () => void;
}

const svgProps = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

function formatTime(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60), s = totalSeconds % 60;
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
    <div className="flex flex-col gap-5 px-5 py-8 w-full max-w-md mx-auto min-h-dvh justify-center">
      {/* Sunset glass panel */}
      <div className="aero-glass flex flex-col gap-5 p-4 from-amber-200/40 to-rose-200/30">
        {/* Countdown + glowing lightbulb */}
        <div className="flex items-center justify-center gap-3">
          <svg
            {...svgProps}
            className="text-amber-500 drop-shadow-[0_0_10px_rgba(251,191,36,0.95)]"
          >
            <path d="M9 18h6M10 21h4" />
            <path d="M12 3a6 6 0 0 1 3.5 10.9c-.5.4-.5 1.1-.5 2.1h-6c0-1-.1-1.7-.6-2.1A6 6 0 0 1 12 3Z" />
          </svg>
          <div
            className="aero-lcd px-4 py-2 text-2xl font-bold tabular-nums tracking-widest text-amber-900 [text-shadow:0_0_14px_rgba(251,191,36,0.8)]"
            role="timer"
            aria-label={`Tempo brainstorm rimanente ${formatTime(remainingSeconds)}`}
          >
            {formatTime(remainingSeconds)}
          </div>
        </div>

        {/* Notes as glossy mini-bubbles */}
        <div className="flex flex-wrap justify-center gap-2">
          {notes.map((n) => (
            <span
              key={n.id}
              className="aero-bubble max-w-[45%] px-3 py-1.5 text-xs font-medium text-amber-950"
            >
              {n.text}
            </span>
          ))}
          {notes.length === 0 && (
            <span className="text-xs font-medium text-amber-900/40">—</span>
          )}
        </div>
      </div>

      {/* Bottom dock: fast input + add + skip */}
      <form
        className="flex items-center gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          handleAdd();
        }}
      >
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="..."
          aria-label="Scrivi una nota"
          className="aero-glass min-h-12 flex-1 rounded-full px-4 text-sm text-amber-950 placeholder:text-amber-800/40 focus:outline-none focus:ring-2 focus:ring-amber-300"
        />
        <button
          type="submit"
          aria-label="Aggiungi nota"
          className="aero-btn flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-amber-400 to-orange-500 text-white shadow-[0_4px_18px_rgba(251,146,60,0.6)]"
        >
          <svg {...svgProps} strokeWidth={2.5}>
            <path d="M12 5v14M5 12h14" />
          </svg>
        </button>
        <button
          type="button"
          onClick={onSkipPhase}
          aria-label="Vai in Pausa"
          className="aero-btn flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-amber-900"
        >
          <svg {...svgProps}>
            <path d="M5 5l10 7-10 7V5ZM19 5v14" />
          </svg>
        </button>
      </form>
    </div>
  );
}