"use client";

import { useState } from "react";
import type { SaveNote } from "@/types/pomodoro";

interface SummaryViewProps {
  totalCycles: number;
  totalFocusedSeconds: number;
  notes: SaveNote[];
  onNewSession: () => void;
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
    <div className="flex flex-col gap-6 px-6 py-10 w-full max-w-md mx-auto min-h-dvh justify-center">
      <div className="text-center">
        <div className="text-5xl" aria-hidden="true">
          &#127881;
        </div>
        <h1 className="mt-3 text-2xl font-bold text-zinc-50">
          Sessione completata!
        </h1>
        <p className="mt-1 text-sm text-zinc-400">
          Bravo, il tuo cervello ha lavorato sodo
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-xl border border-zinc-700 bg-zinc-900/60 p-4 text-center">
          <div className="font-mono text-4xl font-bold tabular-nums text-emerald-400">
            {totalCycles}
          </div>
          <p className="mt-1 text-xs uppercase tracking-widest text-zinc-500">
            Cicli
          </p>
        </div>
        <div className="rounded-xl border border-zinc-700 bg-zinc-900/60 p-4 text-center">
          <div className="font-mono text-4xl font-bold tabular-nums text-amber-400">
            {focusedMinutes}
          </div>
          <p className="mt-1 text-xs uppercase tracking-widest text-zinc-500">
            Min. focus
          </p>
        </div>
      </div>

      {/* Remaining tasks */}
      {remaining.length === 0 ? (
        <div className="rounded-xl border border-emerald-700/50 bg-emerald-950/40 p-4 text-center text-sm text-emerald-200">
          Tutto completato, zero rimasugli!
        </div>
      ) : (
        <>
          <div className="rounded-xl border border-zinc-700 bg-zinc-900/60 p-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Cose rimaste
            </h2>
            <ul className="mt-3 flex flex-col gap-2">
              {remaining.map((note) => (
                <li
                  key={note.id}
                  className="flex items-start gap-2 text-sm text-zinc-200"
                >
                  <span aria-hidden="true" className="shrink-0 text-zinc-600">
                    {"\u2610"}
                  </span>
                  {note.text}
                </li>
              ))}
            </ul>
          </div>

          {/* Copyable Markdown checklist */}
          <div className="rounded-xl border border-zinc-700 bg-zinc-900/60 p-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Cose rimaste (Markdown)
            </h2>
            <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-lg bg-zinc-950/60 p-3 font-mono text-xs text-zinc-300">
              {markdown}
            </pre>
            <button
              type="button"
              onClick={copyMarkdown}
              className="mt-3 min-h-12 w-full rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-sm font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20"
            >
              {copied ? "Copiato!" : "Copia Markdown"}
            </button>
          </div>
        </>
      )}

      {/* New session */}
      <button
        type="button"
        onClick={onNewSession}
        className="min-h-14 w-full rounded-xl bg-emerald-400 text-base font-bold text-emerald-950 transition-colors hover:bg-emerald-300"
      >
        Nuova Sessione
      </button>
    </div>
  );
}