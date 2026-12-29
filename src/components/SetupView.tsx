"use client";

import { TOTAL_TIME_OPTIONS, calculateTotalCycles } from "@/lib/presets";
import type { ComplexityLevel } from "@/types/pomodoro";

interface SetupViewProps {
  totalMinutes: number;
  complexity: ComplexityLevel;
  onSelectMinutes: (minutes: number) => void;
  onSelectComplexity: (level: ComplexityLevel) => void;
  onStart: () => void;
}

const COMPLEXITY_ORDER: ComplexityLevel[] = ["simple", "medium", "high"];

const COMPLEXITY_LABELS: Record<ComplexityLevel, string> = {
  simple: "Semplice",
  medium: "Media",
  high: "Alta",
};

const PRESET_DETAIL: Record<
  ComplexityLevel,
  { work: number; dump: number; brk: number; re: number }
> = {
  simple: { work: 19, dump: 1, brk: 5, re: 1 },
  medium: { work: 24, dump: 1, brk: 5, re: 1.5 },
  high: { work: 34, dump: 1, brk: 8, re: 2 },
};

export default function SetupView({
  totalMinutes,
  complexity,
  onSelectMinutes,
  onSelectComplexity,
  onStart,
}: SetupViewProps) {
  const cycles = calculateTotalCycles(totalMinutes, complexity);
  const detail = PRESET_DETAIL[complexity];

  return (
    <div className="flex flex-col gap-8 px-6 py-10 w-full max-w-md mx-auto">
      <header className="text-center">
        <h1 className="text-2xl font-bold tracking-tight">ToDopamine</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Pomodoro per cervelli che pensano troppo
        </p>
      </header>

      {/* Total time */}
      <section>
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-zinc-500">
          Durata sessione
        </h2>
        <div className="grid grid-cols-4 gap-2">
          {TOTAL_TIME_OPTIONS.map((minutes) => {
            const active = minutes === totalMinutes;
            return (
              <button
                key={minutes}
                type="button"
                onClick={() => onSelectMinutes(minutes)}
                aria-pressed={active}
                className={`min-h-12 rounded-lg border text-base font-semibold transition-colors ${
                  active
                    ? "border-emerald-400 bg-emerald-400/15 text-emerald-300"
                    : "border-zinc-700 bg-zinc-900 text-zinc-300"
                }`}
              >
                {minutes} min
              </button>
            );
          })}
        </div>
      </section>

      {/* Complexity */}
      <section>
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-zinc-500">
          Complessità
        </h2>
        <div className="grid grid-cols-3 gap-2">
          {COMPLEXITY_ORDER.map((level) => {
            const active = level === complexity;
            const p = PRESET_DETAIL[level];
            return (
              <button
                key={level}
                type="button"
                onClick={() => onSelectComplexity(level)}
                aria-pressed={active}
                className={`min-h-24 flex flex-col items-center gap-1 rounded-lg border px-1 py-3 transition-colors ${
                  active
                    ? "border-emerald-400 bg-emerald-400/15"
                    : "border-zinc-700 bg-zinc-900"
                }`}
              >
                <span
                  className={`text-sm font-bold ${
                    active ? "text-emerald-300" : "text-zinc-200"
                  }`}
                >
                  {COMPLEXITY_LABELS[level]}
                </span>
                <span className="text-[11px] leading-tight text-zinc-400">
                  {p.work}+{p.dump} · {p.brk}+{p.re}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Live preview */}
      <div className="rounded-lg border border-zinc-700 bg-zinc-900/60 px-4 py-3 text-center">
        <p className="text-sm text-zinc-300">
          <span className="font-bold text-emerald-300">{cycles}</span>{" "}
          {cycles === 1 ? "ciclo" : "cicli"} da {detail.work + detail.dump} min
          + pausa {detail.brk + detail.re} min
        </p>
      </div>

      <button
        type="button"
        onClick={onStart}
        className="min-h-16 w-full rounded-xl bg-emerald-400 text-lg font-bold text-zinc-950 transition-colors hover:bg-emerald-300 active:bg-emerald-500"
      >
        Inizia Sessione
      </button>
    </div>
  );
}