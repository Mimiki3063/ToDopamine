# CURRENT_SPEC.md - ADHD Study Pomodoro (Save & Load State v0.1)

## Core Concept
A study Pomodoro web app designed for ADHD working memory. Instead of abrupt stops and disorienting restarts, every cycle enforces a **Save State** (1-minute brain dump before the break) and a **Load State** (1–2 minute re-entry to read and organize notes before the next work block).

## Complexity Presets
| Complexity | Work Block | Save State (`BRAIN_DUMP`) | Break (`BREAK`) | Load State (`RE_ENTRY`) |
| :--- | :--- | :--- | :--- | :--- |
| `simple` | 19 min | 1 min (last min of work) | 5 min | 1 min (60s) |
| `medium` | 24 min | 1 min (last min of work) | 5 min | 1.5 min (90s) |
| `high` | 34 min | 1 min (last min of work) | 8 min | 2 min (120s) |

## Core User Flow (v0.1)
1. **`IDLE` (Setup):**
   - Pick total available study time (e.g., 60, 90, 120, 180 min).
   - Pick task complexity (`Semplice`, `Media`, `Alta`).
   - Display calculated number of cycles preview before pressing "Inizia Sessione".
2. **`WORK` (Focus):**
   - Clean countdown, cycle indicator (e.g., `Ciclo 1 / 4`), current active checklist/notes visible on screen.
   - Controls: Pause/Resume, Skip phase.
3. **`BRAIN_DUMP` (Save State - 1 min):**
   - Triggers automatically at the end of `WORK` with a gentle chime and warm amber UI shift.
   - Prompt: *"Fermati un attimo: scrivi cosa stavi facendo e il primo micro-passo al rientro."*
   - Fast input to add bullet notes (saved immediately to `localStorage`).
4. **`BREAK` (Full Rest):**
   - Calm visual state, countdown only, zero distractions.
5. **`RE_ENTRY` (Load State - 1 to 2 min):**
   - Gentle chime wakes the user from break. Work timer does NOT start yet.
   - Displays the notes written during `BRAIN_DUMP`. User can check off, delete, or reorder/add a quick priority note.
   - Giant **"Pronto, riparti!"** button to jump into the next `WORK` cycle early if ready.
6. **`COMPLETED` (Summary):**
   - Shows total minutes studied, cycles completed, and the final saved notes so the user can pick up tomorrow.

## Out of Scope (v0.1 - DO NOT BUILD YET)
- Chore mode / "Gioco delle Sedie" (v0.2)
- Transition minigames (v0.2)
- Local PC Media Bridge / Spotify API (v0.2)
- User authentication or database

## Milestones
- **M1:** Next.js + Tailwind scaffold (`src/`), `src/types/pomodoro.ts`, `src/lib/presets.ts` (complexity configs + pure cycle calculator).
- **M2:** `src/lib/audio.ts` (Web Audio API gentle chimes) + `src/lib/storage.ts` (SSR-safe `localStorage` helpers).
- **M3:** `src/hooks/usePomodoroFSM.ts` (complete FSM with timestamp-based countdown and auto-transitions).
- **M4:** UI components for `IDLE`, `WORK`, and `BREAK` wired into `src/app/page.tsx`.
- **M5:** UI components for `BRAIN_DUMP`, `RE_ENTRY` (interactive notes), `COMPLETED`, and Vercel build check (`npm run build`).