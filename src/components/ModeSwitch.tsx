"use client";

/** Top pill switch between the Study timer and the Musical Chairs game. */
export default function ModeSwitch({ mode, onMode }: {
  mode: "study" | "chairs";
  onMode: (m: "study" | "chairs") => void;
}) {
  const cls = (active: boolean) =>
    `aero-btn flex min-h-12 min-w-12 items-center justify-center rounded-full px-3 ${
      active ? "aero-glass text-sky-800" : "text-zinc-600/70"
    }`;

  return (
    <div className="pointer-events-auto fixed left-1/2 top-4 z-50 -translate-x-1/2">
      <div className="aero-glass flex gap-1 rounded-full p-1">
        <button
          type="button"
          onClick={() => onMode("study")}
          aria-label="Modalità Studio"
          aria-pressed={mode === "study"}
          className={cls(mode === "study")}
        >
          <svg
            viewBox="0 0 24 24"
            width={22}
            height={22}
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="13" r="8" />
            <path d="M12 9v4l2.5 2.5" />
            <path d="M9 2h6" />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => onMode("chairs")}
          aria-label="Gioco delle Sedie"
          aria-pressed={mode === "chairs"}
          className={cls(mode === "chairs")}
        >
          <svg viewBox="0 0 24 24" width={22} height={22} fill="currentColor" aria-hidden="true">
            <path d="M9 18V5l12-2v13" />
            <circle cx="6" cy="18" r="3" />
            <circle cx="18" cy="16" r="3" />
          </svg>
        </button>
      </div>
    </div>
  );
}