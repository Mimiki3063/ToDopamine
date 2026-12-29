# AI_Rules.md - Next.js + Tailwind Constraints (Qwen 4 / OpenCode)

## 1. Tech Stack (STRICT - DO NOT ADD UNREQUESTED PACKAGES)
- **Framework:** Next.js (App Router, `src/` directory) + React + TypeScript + Tailwind CSS.
- **Deployment Target:** Vercel (100% client-side interactive app, zero Node-only runtime APIs in frontend code).
- **State & Storage:** React hooks + `localStorage` only. Always guard `window` / `localStorage` checks for SSR safety (`typeof window !== 'undefined'`).
- **Audio:** Native Web Audio API only (gentle synthesized chimes/beeps that do NOT interrupt background music/videos). Zero external audio files.
- **UI/UX:** Mobile-first, high contrast, dark-mode default (easy on the eyes during study), large tap targets (min 48px), single-screen focus with zero nested menus.

## 2. Architecture & Code Quality
- **Strict FSM:** The session MUST be driven by one explicit Finite State Machine:
  `IDLE` | `WORK` | `BRAIN_DUMP` | `BREAK` | `RE_ENTRY` | `COMPLETED`.
- **Client Boundaries:** Add `'use client';` at the top of any component or hook using React state, effects, `localStorage`, or Web Audio API.
- **Modularity:** Keep every file under 150 lines. Separate types (`src/types/`), pure logic (`src/lib/`), hooks (`src/hooks/`), and UI (`src/components/`).
- **Timer Accuracy:** Calculate remaining time using `Date.now()` timestamps (`targetEndTime - Date.now()`) rather than relying only on `setInterval` ticks, so background tabs never drift.

## 3. Agent Behavior Rules (OpenCode)
- Execute ONLY the single Milestone requested in the current prompt.
- NEVER modify unrelated files or refactor working code unless explicitly asked.
- NEVER output lazy placeholders (`// ... rest of code`). Write complete, compilable files.
- After every milestone, run `npx tsc --noEmit` and confirm zero TypeScript errors before finishing.

## 4. Privacy & Security (STRICT)
- NEVER hardcode IP addresses, local file paths, API keys, tokens, emails, or personal names anywhere in the codebase.
- Ensure `.gitignore` ignores `.env*`, `.next/`, and `node_modules/`.