"use client";

import { useState, type ReactNode } from "react";

import BubbleArena from "@/components/BubbleArena";
import type { ChairsRange, useMusicalChairs } from "@/hooks/useMusicalChairs";

type Chairs = ReturnType<typeof useMusicalChairs>;

const RANGES = [
  { key: "test", icon: "⚡", label: "15-30 s" },
  { key: "short", icon: "💧", label: "5-10 m" },
  { key: "medium", icon: "🌊", label: "8-15 m" },
] as const;

function Svg({ fill = false, sw = 2, size = 24, children }: { fill?: boolean; sw?: number; size?: number; children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={fill ? "currentColor" : "none"}
      stroke={fill ? "none" : "currentColor"} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true">{children}</svg>
  );
}

const PlayIcon = <Svg fill size={28}><path d="M8 5.5v13a1 1 0 0 0 1.53.85l10-6.5a1 1 0 0 0 0-1.7l-10-6.5A1 1 0 0 0 8 5.5Z" /><path d="M18.5 3.5v4a3 3 0 1 1-2-2.83V3.5h2Z" opacity=".85" /></Svg>;
const StopIcon = <Svg fill size={20}><rect x="6" y="6" width="12" height="12" rx="2.5" /></Svg>;
const ArrowIcon = <Svg size={22} sw={2.2}><path d="M5 12h13M13 6l6 6-6 6" /></Svg>;
const SkipIcon = <Svg fill size={20}><path d="M6 5.5v13a1 1 0 0 0 1.53.85l8.97-6.5a1 1 0 0 0 0-1.7L7.53 4.65A1 1 0 0 0 6 5.5Z" /><rect x="17" y="5" width="2.4" height="14" rx="1" /></Svg>;
const WaveIcon = <Svg size={44} sw={1.8}><path d="M4 12c1.5-4 3-6 4.5-6s2.5 12 4 12 2.5-10 4-10 2 6 3 6" /></Svg>;

function RoundOrbs({ n }: { n: number }) {
  if (n === 0) return null;
  return (
    <div className="flex gap-1.5 justify-center" aria-label={`${n} round completati`}>
      {Array.from({ length: n }, (_, i) => <span key={i} className="h-2.5 w-2.5 rounded-full aero-glass"
        style={{ background: "rgba(190, 235, 255, 0.9)" }} />)}
    </div>
  );
}

function IconBtn({ label, onClick, type = "button", children }: { label: string; onClick: () => void; type?: "button" | "submit"; children: ReactNode }) {
  return (
    <button type={type} aria-label={label} onClick={onClick} className="aero-btn rounded-full p-3 text-white cursor-pointer"
      style={{ minWidth: "48px", minHeight: "48px" }}>{children}</button>
  );
}

export default function MusicalChairsView({ chairs }: { chairs: Chairs }) {
  const { phase, roundsCompleted, notes, startRound, finishCheckIn,
    skipMicroBreak, stopSession, addNote, toggleNote } = chairs;
  const [draft, setDraft] = useState("");
  const [selected, setSelected] = useState<ChairsRange>("short");

  /* PLAYING: hidden timer — never render the countdown, only orbs + wave. */
  if (phase === "PLAYING") {
    return (
      <div className="relative flex h-full flex-col items-center justify-center overflow-hidden">
        {roundsCompleted > 0 && <div className="absolute top-4 z-10"><RoundOrbs n={roundsCompleted} /></div>}
        <div className="aero-bubble aero-breathe flex h-44 w-44 items-center justify-center rounded-full text-white/90">
          {WaveIcon}
        </div>
        <p className="aero-bubble-text mt-6 text-sm">La musica è in corso…</p>
        <div className="absolute bottom-6 z-10">
          <IconBtn label="Ferma sessione" onClick={stopSession}>{StopIcon}</IconBtn>
        </div>
      </div>
    );
  }

  /* IDLE: range picker cards + giant glossy Play button. */
  if (phase === "IDLE") {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-8 px-6">
        <div className="flex flex-col gap-4 sm:flex-row">
          {RANGES.map((r) => {
            const sel = selected === r.key;
            return (
              <button key={r.key} type="button" onClick={() => setSelected(r.key)}
                aria-pressed={sel}
                className={`aero-glass aero-btn flex min-w-[120px] flex-col items-center gap-1 rounded-2xl p-5 text-white cursor-pointer ${sel ? "scale-105 ring-2 ring-white/70" : ""}`}>
                <span className="text-3xl leading-none" aria-hidden="true">{r.icon}</span>
                <span className="aero-bubble-text text-xs font-semibold">{r.label}</span>
              </button>
            );
          })}
        </div>
        <button type="button" onClick={() => startRound(selected)}
          aria-label="Avvia Gioco delle Sedie"
          className="aero-btn rounded-full px-10 py-4 text-xl font-semibold text-white flex items-center gap-3 cursor-pointer"
          style={{ minHeight: "64px" }}>
          {PlayIcon}
          Gioca
        </button>
      </div>
    );
  }

  /* CHECK_IN: orbs, bubble arena, input dock, Continue button. */
  if (phase === "CHECK_IN") {
    return (
      <div className="relative flex h-full flex-col items-center overflow-hidden px-4 pb-24 pt-4">
        {roundsCompleted > 0 && <div className="mb-3"><RoundOrbs n={roundsCompleted} /></div>}
        <div className="aero-glass mb-3 flex items-center gap-2 rounded-full px-4 py-1.5 text-white/90">
          <Svg fill size={14}><path d="M12 2a10 10 0 1 0 10 10h-2a8 8 0 1 1-8-8V2Z" /></Svg>
          <span className="aero-bubble-text text-xs">Svuota la mente</span>
        </div>
        <div className="flex w-full flex-1 flex-col">
          <BubbleArena notes={notes} onToggleNote={toggleNote} />
        </div>
        <form className="aero-glass absolute bottom-20 left-1/2 flex w-[92%] max-w-md -translate-x-1/2 items-center gap-2 rounded-full p-2"
          onSubmit={(e) => {
            e.preventDefault();
            const t = draft.trim();
            if (t) { addNote(t); setDraft(""); }
          }}>
          <input value={draft} onChange={(e) => setDraft(e.target.value)}
            placeholder="Scrivi un pensiero…" aria-label="Aggiungi nota"
            className="aero-bubble-text min-w-0 flex-1 bg-transparent px-3 py-2 text-sm outline-none" />
          <button type="submit" aria-label="Crea bolla"
            className="aero-btn flex h-12 w-12 items-center justify-center rounded-full text-lg font-bold text-white cursor-pointer">
            +
          </button>
        </form>
        <button type="button" onClick={finishCheckIn} aria-label="Vai alla micro-pausa"
          className="aero-btn absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full px-8 py-3 font-semibold text-white flex items-center gap-2 cursor-pointer"
          style={{ minHeight: "56px" }}>
          Continua {ArrowIcon}
        </button>
      </div>
    );
  }

  /* MICRO_BREAK: LCD pill in a breathing ring + Skip. */
  const mm = String(Math.floor(chairs.breakRemainingSeconds / 60)).padStart(2, "0");
  const ss = String(chairs.breakRemainingSeconds % 60).padStart(2, "0");
  return (
    <div className="flex h-full flex-col items-center justify-center gap-10">
      <div className="aero-breathe flex h-52 w-52 items-center justify-center rounded-full"
        style={{ background: "radial-gradient(circle, rgba(140, 200, 255, 0.35), rgba(140, 200, 255, 0.05))" }}>
        <div className="aero-lcd px-6 py-3 text-4xl tracking-widest" aria-label="Micro-pausa">
          {mm}:{ss}
        </div>
      </div>
      <IconBtn label="Riprendi musica" onClick={skipMicroBreak}>{SkipIcon}</IconBtn>
    </div>
  );
}