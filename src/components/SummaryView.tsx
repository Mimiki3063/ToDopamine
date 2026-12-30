"use client";

import { useState } from "react";
import type { SaveNote } from "@/types/pomodoro";

interface SummaryViewProps {
  totalCycles: number;
  totalFocusedSeconds: number;
  notes: SaveNote[];
  onNewSession: () => void;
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

function TrophyIcon() {
  return (
    <svg {...svgProps} width={28} height={28}>
      <path d="M8 21h8M12 17v4M7 4h10v6a5 5 0 0 1-10 0V4Z" />
      <path d="M7 6H4a2 2 0 0 0 0 4h3M17 6h3a2 2 0 0 1 0 4h-3" />
    </svg>
  );
}

function RestartIcon() {
  return (
    <svg {...svgProps}>
      <path d="M3 12a9 9 0 1 0 3-6.7" />
      <path d="M3 4v5h5" />
    </svg>
  );
}

export default function SummaryView({
  totalCycles,
  totalFocusedSeconds,
  notes,
  onNewSession,
}: SummaryViewProps) {
  const [copied, setCopied] = useState(false);
  const focusedMinutes = Math.floor(totalFocusedSeconds / 60);
  const remaining = notes.filter((note) => !note.done);
  const markdown = remaining.map((note) => `- [ ] ${note.text}`).join("\n");

  const copyMarkdown = async () => {
    if (typeof window === "undefined") return;
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 px-5 py-8 w-full max-w-md mx-auto min-h-dvh justify-center">
      {/* Completed-cycle orbs + focus pill */}
      <div className="flex flex-col items-center gap-3">
        <div
          role="img"
          aria-label={`${totalCycles} cicli completati`}
          className="flex items-center gap-2"
        >
          {Array.from({ length: totalCycles }, (_, i) => (
            <span
              key={i}
              className="h-2.5 w-2.5 rounded-full bg-lime-400 shadow-[0_0_12px_rgba(163,230,53,0.8)]"
            />
          ))}
        </div>
        <div className="aero-bubble flex items-center gap-2 px-4 py-2 text-sm font-bold text-emerald-950">
          <span aria-hidden="true">⏱</span>
          <span className="tabular-nums">{focusedMinutes}m</span>
        </div>
      </div>

      {/* Remaining notes as copyable Markdown checklist */}
      {remaining.length > 0 ? (
        <div className="aero-glass flex flex-col gap-3 p-4">
          <pre className="max-h-48 overflow-y-auto whitespace-pre-wrap rounded-lg bg-white/40 p-3 font-mono text-xs text-emerald-950">
            {markdown}
          </pre>
          <button
            type="button"
            onClick={copyMarkdown}
            aria-label={copied ? "Copiato!" : "Copia lista Markdown"}
            className="aero-btn flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-b from-emerald-400 to-teal-500 text-sm font-bold text-white shadow-[0_4px_18px_rgba(16,185,129,0.5)]"
          >
            {copied ? (
              <svg {...svgProps} className="text-white">
                <path d="M4 12.5l5 5L20 6.5" />
              </svg>
            ) : (
              <svg {...svgProps} className="text-white">
                <rect x="9" y="9" width="11" height="11" rx="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
            )}
          </button>
        </div>
      ) : (
        /* All done: radiant star/trophy inside a bubble */
        <div className="flex justify-center">
          <div
            className="aero-bubble flex h-28 w-28 items-center justify-center text-amber-500 drop-shadow-[0_0_18px_rgba(251,191,36,0.9)]"
            aria-label="Tutto completato, zero rimasugli"
            role="img"
          >
            <TrophyIcon />
          </div>
        </div>
      )}

      {/* Icon-only restart */}
      <div className="flex justify-center">
        <button
          type="button"
          onClick={onNewSession}
          aria-label="Nuova Sessione"
          className="aero-btn flex h-14 w-14 items-center justify-center rounded-full text-emerald-900"
        >
          <RestartIcon />
        </button>
      </div>
    </div>
  );
}