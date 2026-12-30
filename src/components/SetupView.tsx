"use client";

import type { ComplexityLevel } from "@/types/pomodoro";

const TIME_OPTIONS = [60, 90, 120, 180].map((m) => ({ minutes: m, label: `${m}m` }));

const COMPLEXITIES: Array<{
  key: ComplexityLevel;
  label: string;
  droplets: number;
  hint: string;
  focus: string;
}> = [
  { key: "simple", label: "Semplice", droplets: 1, hint: "19m", focus: "35m" },
  { key: "medium", label: "Media", droplets: 2, hint: "24m", focus: "30m" },
  { key: "high", label: "Impegnativa", droplets: 3, hint: "34m", focus: "28m" },
];

/* Glossy droplet, one per complexity level. */
function Droplet({ glow }: { glow: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`h-3 w-2.5 rounded-b-full rounded-t-[60%] transition-all ${
        glow
          ? "bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,0.95)]"
          : "bg-white/40 shadow-[inset_0_1px_2px_rgba(255,255,255,0.7)]"
      }`}
    />
  );
}

/* Mini glass orbs mirroring WorkView's cycle dots. */
function CycleOrbs({ total, current }: { total: number; current: number }) {
  return (
    <div className="flex items-center justify-center gap-1.5" role="img" aria-label={`${total} cicli`}>
      {Array.from({ length: total }, (_, i) => {
        const tone =
          i < current
            ? "bg-lime-400 shadow-[0_0_12px_rgba(163,230,53,0.8)]"
            : i === current
              ? "bg-cyan-400 shadow-[0_0_14px_rgba(34,211,238,0.9)]"
              : "bg-white/15 border border-white/25 backdrop-blur-sm";
        return <span key={i} className={`h-2.5 w-2.5 rounded-full ${tone}`} />;
      })}
    </div>
  );
}

export interface SetupViewProps {
  selectedMinutes: number;
  totalCycles: number;
  complexity: ComplexityLevel;
  onSelectMinutes: (minutes: number) => void;
  onSelectComplexity: (c: ComplexityLevel) => void;
  onStart: () => void;
}

export default function SetupView({
  selectedMinutes,
  totalCycles,
  complexity,
  onSelectMinutes,
  onSelectComplexity,
  onStart,
}: SetupViewProps) {
  const active = COMPLEXITIES.find((c) => c.key === complexity) ?? COMPLEXITIES[0];

  return (
    <div className="flex flex-col gap-5 px-5 py-8 w-full max-w-md mx-auto min-h-dvh justify-center">
      {/* Glossy title badge */}
      <div className="flex justify-center">
        <h1 className="aero-glass px-6 py-2 text-lg font-bold tracking-wide text-cyan-950 [text-shadow:0_1px_0_rgba(255,255,255,0.7)]">
          ToDopamine
        </h1>
      </div>

      {/* Duration pills */}
      <div className="flex justify-center gap-2" role="group" aria-label="Durata sessione">
        {TIME_OPTIONS.map((t) => {
          const on = t.minutes === selectedMinutes;
          return (
            <button
              key={t.minutes}
              type="button"
              onClick={() => onSelectMinutes(t.minutes)}
              aria-pressed={on}
              className={`min-h-12 rounded-full px-4 text-sm font-semibold transition-all ${
                on
                  ? "aero-bubble bg-cyan-400/90 text-white shadow-[0_0_16px_rgba(34,211,238,0.8)]"
                  : "aero-bubble text-white/85"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Complexity cards with glowing droplets + numeric cue */}
      <div className="grid grid-cols-3 gap-2" role="group" aria-label="Complessitá">
        {COMPLEXITIES.map((c) => {
          const on = c.key === complexity;
          return (
            <button
              key={c.key}
              type="button"
              onClick={() => onSelectComplexity(c.key)}
              aria-pressed={on}
              className={`aero-glass flex flex-col items-center gap-1.5 p-3 transition-all ${
                on
                  ? "ring-2 ring-cyan-300 shadow-[0_0_24px_rgba(103,232,249,0.75)] scale-[1.03]"
                  : "opacity-70 hover:opacity-95"
              }`}
            >
              <span className="flex gap-1">
                {Array.from({ length: c.droplets }, (_, i) => (
                  <Droplet key={i} glow={on} />
                ))}
              </span>
              <span className="text-xs font-bold text-cyan-950">{c.label}</span>
              <span className="text-[10px] font-semibold text-cyan-800/70">{c.hint}</span>
            </button>
          );
        })}
      </div>

      {/* Live cycle preview */}
      <div className="aero-glass flex flex-col items-center gap-2 px-4 py-3">
        <CycleOrbs total={totalCycles} current={0} />
        <p className="text-xs font-semibold text-cyan-900/70">
          {totalCycles} cicli · {active.hint} lavoro · {active.focus} pausa
        </p>
      </div>

      {/* Giant glossy Play button */}
      <button
        type="button"
        onClick={onStart}
        aria-label="Inizia Sessione"
        className="aero-btn aero-breathe mx-auto flex h-16 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-cyan-400/90 to-teal-500/85 text-white shadow-[0_8px_28px_rgba(13,148,136,0.5)]"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true">
          <path d="M7 4.5v15l13-7.5-13-7.5Z" />
        </svg>
        <span className="text-lg font-bold tracking-wide drop-shadow">Inizia</span>
      </button>
    </div>
  );
}