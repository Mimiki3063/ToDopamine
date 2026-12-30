"use client";

import { useState } from "react";

import { playBubblePop } from "@/lib/audio";
import type { SaveNote } from "@/types/pomodoro";

interface BubbleArenaProps {
  notes: SaveNote[];
  onToggleNote: (id: string) => void;
}

/* Deterministic organic placement: a small hash of the note id spreads the
 * bubbles over the arena in a rough ring. Same id -> same spot on every
 * render, so notes never teleport when the list re-renders. */
function hashId(id: string) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  return h;
}

function bubbleStyle(id: string, index: number) {
  const h = hashId(id);
  const angle = ((index % 7) / 7 + (h % 100) / 700) * Math.PI * 2;
  const radius = 18 + ((h % 100) / 100) * 26; // % of arena, keeps a margin
  const size = 88 + (h % 33); // 88-120px
  const x = 50 + Math.cos(angle) * radius;
  const y = 44 + Math.sin(angle) * radius * 0.62;
  return {
    width: `${size}px`,
    height: `${size}px`,
    left: `${Math.min(84, Math.max(16, x))}%`,
    top: `${Math.min(78, Math.max(12, y))}%`,
    animation: `aero-float ${4.5 + (h % 15) / 5}s ease-in-out ${
      ((h % 40) / 10).toFixed(1)
    }s infinite`,
  };
}

export default function BubbleArena({ notes, onToggleNote }: BubbleArenaProps) {
  const active = notes.filter((n) => !n.done);
  const popped = notes.filter((n) => n.done);
  const [poppingIds, setPoppingIds] = useState<string[]>([]);

  const pop = (note: SaveNote) => {
    if (poppingIds.includes(note.id)) return;
    playBubblePop();
    setPoppingIds((ids) => [...ids, note.id]);
    setTimeout(() => {
      onToggleNote(note.id);
      setPoppingIds((ids) => ids.filter((id) => id !== note.id));
    }, 240);
  };

  return (
    <div className="relative w-full flex-1 min-h-[280px] overflow-hidden">
      {active.length === 0 && (
        <p className="absolute inset-0 flex items-center justify-center text-sm text-slate-400">
          No bubbles yet... type one below!
        </p>
      )}

      {active.map((note, index) => (
        <button
          key={note.id}
          type="button"
          onClick={() => pop(note)}
          aria-label={`Pop task: ${note.text}`}
          className="aero-bubble absolute -translate-x-1/2 -translate-y-1/2"
          style={bubbleStyle(note.id, index)}
        >
          <span className="aero-bubble-text">{note.text}</span>
        </button>
      ))}

      {popped.length > 0 && (
        <div
          className="absolute bottom-1.5 left-0 right-0 flex flex-wrap items-center justify-center gap-2 px-2"
          aria-label="Completed tasks"
        >
          {popped.map((note) => (
            <button
              key={note.id}
              type="button"
              onClick={() => onToggleNote(note.id)}
              title={note.text}
              aria-label={`Restore task: ${note.text}`}
              className="aero-drop"
            />
          ))}
        </div>
      )}
    </div>
  );
}