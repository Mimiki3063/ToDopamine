"use client";

import { useState } from "react";

import AeroBackdrop from "@/components/AeroBackdrop";
import BreakView from "@/components/BreakView";
import BrainDumpView from "@/components/BrainDumpView";
import ModeSwitch from "@/components/ModeSwitch";
import MusicalChairsView from "@/components/MusicalChairsView";
import ReEntryView from "@/components/ReEntryView";
import SetupView from "@/components/SetupView";
import SummaryView from "@/components/SummaryView";
import WorkView from "@/components/WorkView";
import { useMusicalChairs } from "@/hooks/useMusicalChairs";
import { usePomodoroFSM } from "@/hooks/usePomodoroFSM";
import { calculateTotalCycles } from "@/lib/presets";
import { ComplexityLevel, type SessionPhase } from "@/types/pomodoro";

const CHAIR_SKIES: Record<string, SessionPhase> = { IDLE: "IDLE", PLAYING: "WORK", CHECK_IN: "BRAIN_DUMP", MICRO_BREAK: "BREAK" };

export default function Home() {
  const {
    phase, totalCycles, currentCycle, remainingSeconds, isPaused,
    notes, totalFocusedSeconds, startSession, togglePause, skipPhase,
    resetSession, addNote, toggleNote, deleteNote, moveNote,
  } = usePomodoroFSM();

  const chairs = useMusicalChairs();
  const [mode, setMode] = useState<"study" | "chairs">("study");
  const [selectedMinutes, setSelectedMinutes] = useState(60);
  const [selectedComplexity, setSelectedComplexity] = useState<ComplexityLevel>("medium");

  // Chairs game owns the screen unless a study session is running.
  if (mode === "chairs" && phase === "IDLE") {
    return (
      <main className="min-h-dvh text-zinc-100">
        <AeroBackdrop phase={CHAIR_SKIES[chairs.phase]} />
        {chairs.phase === "IDLE" && (
          <ModeSwitch mode={mode} onMode={setMode} />
        )}
        <MusicalChairsView chairs={chairs} />
      </main>
    );
  }

  if (phase === "IDLE") {
    return (
      <main className="min-h-dvh text-zinc-100">
        <AeroBackdrop phase={phase} />
        <ModeSwitch mode={mode} onMode={setMode} />
        <SetupView
          selectedMinutes={selectedMinutes}
          totalCycles={calculateTotalCycles(selectedMinutes, selectedComplexity)}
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
      <main className="min-h-dvh text-zinc-100">
        <AeroBackdrop phase={phase} />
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
      <main className="min-h-dvh text-teal-50">
        <AeroBackdrop phase={phase} />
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
      <main className="min-h-dvh text-amber-50">
        <AeroBackdrop phase={phase} />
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
      <main className="min-h-dvh text-emerald-50">
        <AeroBackdrop phase={phase} />
        <ReEntryView
          remainingSeconds={remainingSeconds}
          notes={notes}
          onToggleNote={toggleNote}
          onDeleteNote={deleteNote}
          onMoveNote={moveNote}
          onAddNote={addNote}
          onSkipPhase={skipPhase}
        />
      </main>
    );
  }

  return (
    <main className="min-h-dvh text-zinc-100">
      <AeroBackdrop phase={phase} />
      <SummaryView
        totalCycles={totalCycles}
        totalFocusedSeconds={totalFocusedSeconds}
        notes={notes}
        onNewSession={resetSession}
      />
    </main>
  );
}