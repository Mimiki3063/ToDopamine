'use client';

import type { SessionPhase } from '@/types/pomodoro';

/** Per-phase sky gradients: the living world shifts atmosphere with the FSM. */
const SKIES: Record<SessionPhase, string> = {
  IDLE: 'linear-gradient(180deg, #7dd3fc 0%, #38bdf8 40%, #67e8f9 75%, #a3e635 100%)',
  WORK: 'linear-gradient(180deg, #7dd3fc 0%, #38bdf8 40%, #67e8f9 75%, #a3e635 100%)',
  BRAIN_DUMP:
    'linear-gradient(180deg, #fbbf24 0%, #f59e0b 30%, #d97706 58%, #0e7490 100%)',
  BREAK: 'linear-gradient(180deg, #0e7490 0%, #155e75 45%, #134e4a 100%)',
  RE_ENTRY: 'linear-gradient(180deg, #34d399 0%, #22d3ee 60%, #bae6fd 100%)',
  COMPLETED:
    'linear-gradient(115deg, #f9a8d4 0%, #fde047 25%, #86efac 50%, #67e8f9 75%, #a5b4fc 100%)',
};

/** 10 lightweight rising bubbles: left %, diameter px, float s, delay s. */
const BUBBLES = [
  { left: 4, size: 22, duration: 16, delay: 0 },
  { left: 12, size: 14, duration: 12, delay: 3 },
  { left: 20, size: 30, duration: 18, delay: 1 },
  { left: 31, size: 16, duration: 13, delay: 6 },
  { left: 42, size: 26, duration: 20, delay: 2 },
  { left: 53, size: 12, duration: 11, delay: 8 },
  { left: 64, size: 20, duration: 15, delay: 4 },
  { left: 75, size: 34, duration: 21, delay: 0 },
  { left: 86, size: 15, duration: 12, delay: 5 },
  { left: 94, size: 24, duration: 17, delay: 9 },
];

export default function AeroBackdrop({ phase }: { phase: SessionPhase }) {
  const isSkyPhase = phase === 'IDLE' || phase === 'WORK';

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden transition-all duration-1000"
      style={{ background: SKIES[phase] }}
    >
      {/* Soft lime-green horizon glow (bright sky phases). */}
      <div
        className={`absolute inset-x-0 bottom-0 h-1/3 transition-all duration-1000 ${
          isSkyPhase ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(ellipse at 50% 100%, rgba(163, 230, 53, 0.55) 0%, transparent 70%)',
        }}
      />
      {/* Subtle diagonal sunbeams (bright sky phases). */}
      <div
        className={`absolute inset-0 transition-all duration-1000 ${
          isSkyPhase ? 'opacity-40' : 'opacity-0'
        }`}
        style={{
          background:
            'repeating-linear-gradient(115deg, rgba(255, 255, 255, 0.35) 0 6px, transparent 6px 46px)',
        }}
      />
      {/* Gentle caustic light shimmer (tranquil break aquarium). */}
      <div
        className={`absolute inset-0 transition-all duration-1000 ${
          phase === 'BREAK' ? 'opacity-30' : 'opacity-0'
        }`}
        style={{
          background:
            'repeating-radial-gradient(circle at 30% 20%, rgba(255, 255, 255, 0.25) 0 2px, transparent 2px 40px)',
        }}
      />
      {/* Iridescent soap bubbles gently rising through the world. */}
      {BUBBLES.map((b, i) => (
        <span
          key={i}
          className="aero-bubble absolute bottom-[-8vh]"
          style={{
            left: `${b.left}%`,
            width: b.size,
            height: b.size,
            animation: `rise-ambient ${b.duration}s linear ${b.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}