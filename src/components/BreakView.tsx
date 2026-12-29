"use client";

interface BreakViewProps {
  remainingSeconds: number;
  isPaused: boolean;
  onTogglePause: () => void;
  onSkipPhase: () => void;
}

function formatTime(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function BreakView({
  remainingSeconds,
  isPaused,
  onTogglePause,
  onSkipPhase,
}: BreakViewProps) {
  return (
    <div className="flex flex-col gap-8 px-6 py-10 w-full max-w-md mx-auto min-h-dvh justify-center">
      {/* Countdown */}
      <div className="text-center">
        <div className="font-mono text-7xl font-bold tabular-nums tracking-tight text-teal-100">
          {formatTime(remainingSeconds)}
        </div>
        <p className="mt-3 text-base text-teal-300/90">
          {isPaused ? "In pausa" : "Stacca dallo schermo, respira."}
        </p>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={onTogglePause}
          className="min-h-14 w-full rounded-xl bg-teal-800/80 text-base font-semibold text-teal-50 transition-colors hover:bg-teal-700"
        >
          {isPaused ? "Riprendi" : "Pausa"}
        </button>
        <button
          type="button"
          onClick={onSkipPhase}
          className="min-h-12 w-full rounded-xl border border-teal-700/50 bg-transparent text-sm font-semibold text-teal-200 transition-colors hover:bg-teal-900/40"
        >
          Salta fase
        </button>
      </div>
    </div>
  );
}