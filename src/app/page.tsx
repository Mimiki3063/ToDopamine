"use client";

import { useState } from "react";

import BreakView from "@/components/BreakView";
import BrainDumpView from "@/components/BrainDumpView";
import ReEntryView from "@/components/ReEntryView";
import SetupView from "@/components/SetupView";
import SummaryView from "@/components/SummaryView";
import WorkView from "@/components/WorkView";
import { usePomodoroFSM } from "@/hooks/usePomodoroFSM";
import type { ComplexityLevel } from "@/types/pomodoro";

export default function Home() {
  const {
    phase,
    totalMinutes,
    complexity,
    totalCycles,
    currentCycle,
    remainingSeconds,
    isPaused,
    notes,
    totalFocusedSeconds,
    startSession,
    togglePause,
    skipPhase,
    resetSession,
    addNote,
    toggleNote,
    deleteNote,
    moveNote,
  } = usePomodoroFSM();

  const [selectedMinutes, setSelectedMinutes] = useState(60);
  const [selectedComplexity, setSelectedComplexity] =
    useState<ComplexityLevel>("medium");

  if (phase === "IDLE") {
    return (
      <main className="min-h-dvh bg-zinc-950 text-zinc-100">
        <SetupView
          totalMinutes={selectedMinutes}
          complexity={selectedComplexity}
          onSelectMinutes={setSelectedMinutes}
          onSelectComplexity={setSelectedComplexity}
          onStart={() => startSession(selectedMinutes, selectedComplexity)}
        />
      </main>
    );
  }

  if (phase === "WORK") {
    return (
      <main className="min-h-dvh bg-zinc-950 text-zinc-100">
        <WorkView
          remainingSeconds={remainingSeconds}
          currentCycle={currentCycle}
          totalCycles={totalCycles}
          isPaused={isPaused}
          notes={notes}
          onAddNote={addNote}
          onToggleNote={toggleNote}
          onTogglePause={togglePause}
          onSkipPhase={skipPhase}
          onResetSession={resetSession}
        />
      </main>
    );
  }

  if (phase === "BREAK") {
    return (
      <main className="min-h-dvh bg-teal-950 text-teal-50">
        <BreakView
          remainingSeconds={remainingSeconds}
          isPaused={isPaused}
          onTogglePause={togglePause}
          onSkipPhase={skipPhase}
        />
      </main>
    );
  }

  if (phase === "BRAIN_DUMP") {
    return (
      <main className="min-h-dvh bg-amber-950 text-amber-50">
        <BrainDumpView
          remainingSeconds={remainingSeconds}
          notes={notes}
          onAddNote={addNote}
          onSkipPhase={skipPhase}
        />
      </main>
    );
  }

  if (phase === "RE_ENTRY") {
    return (
      <main className="min-h-dvh bg-emerald-950 text-emerald-50">
        <ReEntryView
          remainingSeconds={remainingSeconds}
          notes={notes}
          onToggleNote={toggleNote}
          onDeleteNote={deleteNote}
          onMoveNote={moveNote}
          onAddNote={addNote}
          onRestart={skipPhase}
        />
      </main>
    );
  }

  return (
    <main className="min-h-dvh bg-zinc-950 text-zinc-100">
      <SummaryView
        totalCycles={totalCycles}
        totalFocusedSeconds={totalFocusedSeconds}
        notes={notes}
        onNewSession={resetSession}
      />
    </main>
  );
}