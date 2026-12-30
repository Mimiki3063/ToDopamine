"use client";

import { useState } from "react";

import BubbleArena from "@/components/BubbleArena";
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
  const m = Math.floor(totalSeconds / 60), s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

/* Inline crisp white SVGs for the icon-only dock controls. */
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
    <div className="flex h-dvh flex-col px-4 pb-4 pt-6 w-full max-w-2xl mx-auto">
      {/* HUD: cycle orbs + breathing LCD timer, zero text */}
      <div className="flex flex-col items-center gap-3">
        <div
          className="flex items-center gap-2"
          role="img"
          aria-label={`Ciclo ${currentCycle} di ${totalCycles}`}
        >
          {Array.from({ length: totalCycles }, (_, i) => {
            const n = i + 1;
            const tone =
              n < currentCycle
                ? "bg-lime-400 shadow-[0_0_12px_rgba(163,230,53,0.8)]"
                : n === currentCycle
                  ? "bg-cyan-400 shadow-[0_0_14px_rgba(34,211,238,0.9)]"
                  : "bg-white/15 backdrop-blur-sm border border-white/25";
            return <span key={n} className={`h-2.5 w-2.5 rounded-full ${tone}`} />;
          })}
        </div>
        <div className={`aero-lcd ${isPaused ? "aero-breathe" : ""}`}>
          {formatTime(remainingSeconds)}
        </div>
      </div>

      {/* Diegetic task arena */}
      <BubbleArena notes={notes} onToggleNote={onToggleNote} />

      {/* Aqua dock: glossy input + icon-only controls */}
      <div className="aero-glass mx-auto flex w-full max-w-xl items-center gap-2 rounded-full p-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") submit();
          }}
          placeholder="+"
          aria-label="Aggiungi task"
          className="min-h-10 min-w-0 flex-1 rounded-full bg-transparent px-4 text-sm text-white placeholder:text-white/50 focus:outline-none"
        />
        <button
          type="button"
          onClick={submit}
          disabled={!draft.trim()}
          aria-label="Aggiungi una bolla"
          className="aero-btn flex min-h-12 min-w-12 items-center justify-center disabled:opacity-40"
        >
          <svg {...svgProps}>
            <path d="M12 5v14M5 12h14" />
          </svg>
        </button>
        <button
          type="button"
          onClick={onTogglePause}
          aria-label={isPaused ? "Riprendi" : "Pausa"}
          className="aero-btn flex min-h-12 min-w-12 items-center justify-center"
        >
          {isPaused ? (
            <svg {...svgProps}>
              <path d="M7 4l12 8-12 8V4z" fill="currentColor" />
            </svg>
          ) : (
            <svg {...svgProps}>
              <path d="M8 5v14M16 5v14" />
            </svg>
          )}
        </button>
        <button
          type="button"
          onClick={onSkipPhase}
          aria-label="Salta fase"
          className="aero-btn flex min-h-12 min-w-12 items-center justify-center"
        >
          <svg {...svgProps}>
            <path d="M6 5l8 7-8 7V5zM17 5v14" />
          </svg>
        </button>
        <button
          type="button"
          onClick={onResetSession}
          aria-label="Ripristina sessione"
          className="aero-btn flex min-h-12 min-w-12 items-center justify-center"
        >
          <svg {...svgProps}>
            <path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5" />
          </svg>
        </button>
      </div>
    </div>
  );
}