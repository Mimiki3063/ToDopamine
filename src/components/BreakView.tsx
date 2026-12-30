"use client";

const svgProps = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

function PauseIcon() {
  return (
    <svg {...svgProps}>
      <path d="M9 5v14M15 5v14" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg {...svgProps} fill="currentColor" stroke="none">
      <path d="M7 4.5v15l13-7.5-13-7.5Z" />
    </svg>
  );
}

function SkipIcon() {
  return (
    <svg {...svgProps}>
      <path d="M5 5l10 7-10 7V5ZM19 5v14" />
    </svg>
  );
}

export interface BreakViewProps {
  remainingSeconds: number;
  isPaused: boolean;
  onTogglePause: () => void;
  onSkipPhase: () => void;
}

function formatTime(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60), s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function BreakView({
  remainingSeconds,
  isPaused,
  onTogglePause,
  onSkipPhase,
}: BreakViewProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-8 px-6 py-10 w-full max-w-md mx-auto min-h-dvh">
      {/* Breathing translucent water ring around the LCD */}
      <div className="relative flex items-center justify-center">
        <div
          aria-hidden="true"
          className="aero-breathe absolute h-44 w-44 rounded-full border border-cyan-200/50 bg-cyan-300/10 backdrop-blur-md shadow-[0_0_30px_rgba(103,232,249,0.35)]"
        />
        <div
          aria-hidden="true"
          className="aero-breathe absolute h-56 w-56 rounded-full border border-white/20 bg-white/5"
        />
        <div
          className="aero-lcd relative px-6 py-4 text-4xl font-bold tabular-nums tracking-widest text-cyan-900 [text-shadow:0_0_18px_rgba(103,232,249,0.9)]"
          role="timer"
          aria-label={`Tempo pausa rimanente ${formatTime(remainingSeconds)}`}
        >
          {formatTime(remainingSeconds)}
        </div>
      </div>

      {/* Icon-only actions */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onTogglePause}
          aria-label={isPaused ? "Riprendi" : "Pausa"}
          className="aero-btn flex h-14 w-14 items-center justify-center rounded-full text-cyan-900"
        >
          {isPaused ? <PlayIcon /> : <PauseIcon />}
        </button>
        <button
          type="button"
          onClick={onSkipPhase}
          aria-label="Salta fase"
          className="aero-btn flex h-14 w-14 items-center justify-center rounded-full text-cyan-900"
        >
          <SkipIcon />
        </button>
      </div>
    </div>
  );
}