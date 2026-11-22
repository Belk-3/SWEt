# AGENTS.md — Smart Campus Room Availability Checker

Instructions for any AI coding agent (Claude Code, Bolt, Copilot, Codex…) working in this repository.
Read this whole file before changing anything.

## 1. Purpose
Single-page tool that answers one question: *can Room B-204 be booked for this time slot today?*
One room, fictional booking data (10:00–11:00), a simulated "now". It never creates, stores or cancels bookings.
An "Explain availability" button shows a short mock-AI explanation of an already computed result.

## 2. Architecture (read before editing)
| Layer | File | Rule |
|---|---|---|
| Entry | `index.html` → `src/main.tsx` → `src/App.tsx` | App wires state to components only |
| Business rules | `src/lib/canBook.ts` | **Single source of truth** for availability; pure function |
| Time helpers | `src/lib/time.ts` | `hhmmToMinutes`, `minutesToHHMM`; no business rules |
| Timeline preview | `src/lib/preview.ts` | Calls `canBook`, never re-implements it |
| Reason code | `src/lib/reasonCode.ts` | Picks one code from `canBook`'s structured `codes` |
| Explain feature | `src/lib/explain/*` | `contract.ts` validation, `explainService.ts` orchestration, `mockAdapter.ts` (Adapter seam for a future LLM), `buildInput.ts` UI→contract mapping |
| UI | `src/components/*` | Presentation only — no booking rules in components |
| Tests | `src/**/*.test.ts` (Vitest) | Next to the code they test |

## 3. Setup
- Node 20+ (verified on Node 24.13.1 / npm 11.8.0).
- `npm ci` — installs exactly what `package-lock.json` pins. Do **not** use `npm install <pkg>`.
- `npm run dev` — local dev server (Vite, http://localhost:5173).

## 4. Safe commands (may be run without asking)
- `npm ci`
- `npm test` · `npm run typecheck` · `npm run lint` · `npm run build`
- `npm run dev` / `npm run preview` (local only)
- `npm audit` (read-only report)
- `git status` · `git diff` · `git log` · `git add` · `git commit` on a feature branch

## 5. Coding conventions
- TypeScript strict; no `any`, no `// @ts-ignore`.
- Import project modules with the `@/` alias (`@/lib/canBook`).
- Prefer minimal, safe changes; one concern per commit.
- Keep `canBook.ts` pure; do not duplicate booking validation anywhere else.
- Preserve existing user-facing validation messages and their order.
- Do not mutate booking fixtures (`EXISTING` in `App.tsx`).
- Avoid unnecessary design patterns and new dependencies.

## 6. Acceptance criteria (must stay true after every change)
- **AC-1 Booking rules.** `canBook` rejects invalid/past times (start must be strictly after now; 00:00–24:00; whole minutes; start < end), durations over 120 min, a blocked room, and overlaps; touching endpoints are allowed.
- **AC-2 End of day.** A valid slot ending at 24:00 (e.g. 22:00–24:00, now 09:00) is *Available* and receives a non-fallback explanation.
- **AC-3 Honest explanation.** The explanation never contradicts the availability status and never mentions a time the user did not enter.
- **AC-4 Safety.** No network calls, no secrets, no database/backend; booking fixtures unchanged.
- **AC-5 Quality gate.** `npm test` all green, `npm run typecheck` and `npm run build` pass. `npm run lint` must not get worse (known baseline: 1 error, see §9).

## 7. Test expectations
- Every behaviour change ships with a Vitest test (regression test for every bug fix).
- Run all four checks before proposing a change and paste the **real** output. Never claim a check passed without running it.
- Report every changed file and why.

## 8. Forbidden actions
- Adding, printing or committing secrets, API keys, tokens or `.env` files.
- Any deployment or publishing (Bolt publish, Netlify, GitHub Pages…) without explicit human approval.
- Destructive commands: `rm -rf`, `git reset --hard`, `git clean -fd`, `git push --force`, rewriting history, deleting branches.
- Unreviewed dependency changes: `npm install <pkg>`, `npm update`, `npm audit fix` (with or without `--force`), editing `package-lock.json` by hand.
- Adding a backend, database SDK (e.g. Supabase), login or booking creation.
- Network calls from the browser; real LLM keys in client code (a real adapter must keep keys server-side).
- Editing files outside the requested scope, including `.bolt/` and this file, unless asked.

## 9. Known state / open risks
- `npm run lint` fails with 1 pre-existing error (`DAY_START` unused in `DayTimeline.tsx`) — owner: student; tracked as risk R2.
- `npm audit` reports dev-only vulnerabilities (production tree: 0) — tracked as R3; fix only in a reviewed dependency PR.

## 10. Review gates
1. Agent works on a feature branch (or worktree), never directly on `main`.
2. Agent provides: change summary, diff, test/typecheck/lint/build output, risk notes.
3. A human reviews the diff **and** the output, then merges. Nothing is published without that approval.

## 11. Explain-availability rules
- The mock LLM only explains an existing `canBook` result; it never decides availability.
- Explanations are validated (≤300 chars, ≤2 sentences, no contradiction); failures fall back to deterministic text.
- Mock mode only: no network, no keys in the browser.
