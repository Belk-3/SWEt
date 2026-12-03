# Practice 13 (week 14) — Team workflow: Git, issues, pull request and code review

Pair work on the **Smart Campus Room Availability Checker**: one small, safe change taken through the full
collaboration cycle — issue → branch → commit → pull request → human review → AI review → tests → merge.

**Team change:** improve the validation message for a 121-minute request (duration > 120).
Booking decisions and the fictional booking data stay unchanged.

## Baseline

This folder starts as an unchanged copy of the final code-based project from
[`practice-12-low-code-comparison/code-based`](../practice-12-low-code-comparison/code-based) (Bolt v15):
React + TypeScript + Vite, rules in `src/lib/availability.ts`, display-only UI.

Baseline checks (run locally before any change):

| Check | Command | Result |
| --- | --- | --- |
| Unit tests | `npm test` | 77/77 passed (6 files) |
| Type check | `npm run typecheck` | passed |
| Lint | `npm run lint` | 1 error, pre-existing: unused `DAY_START` in `src/components/DayTimeline.tsx` |
| Build | `npm run build` | passed |

## Setup and tests

Requires Node.js 18+.

```bash
cd practice-13-week14
npm ci              # install exact versions from package-lock.json
npm test            # Vitest unit tests
npm run typecheck   # TypeScript
npm run lint        # ESLint
npm run build       # production build into dist/
npm run dev         # start the app locally
```

`.gitignore` excludes `node_modules/`, `dist/`, `coverage/`, logs and secret files (`.env`, `.env.*`, `*.pem`, `*.key`).
The project needs no keys: the "Explain" feature uses a mock adapter.

## Acceptance criteria (shared)

- **AC1** start time is in the future.
- **AC2** duration is > 0 and ≤ 120 minutes.
- **AC3** overlapping bookings are unavailable.
- **AC4** blocked room is unavailable.
- **AC5** result is clear; bookings remain unchanged.
- **AC6** invalid inputs show understandable feedback.

## Team rules

- An issue comes first; every branch, commit and PR links to it (`#N` in the message, `Closes #N` in the PR).
- One branch per issue, e.g. `fix/duration-feedback`, `test/duration-121`. No direct pushes to `main` after the baseline.
- The author never approves their own PR; the other teammate reviews and leaves at least two substantive comments.
- Merge only when tests pass and the reviewer has approved. If a gate fails: **NO MERGE**, the PR stays open and the blocker is written down.
- Only fictional data. No secrets, no deployment from this folder.

## Trace (filled in as the work happens)

| Step | Reference |
| --- | --- |
| Baseline commit | — |
| Issue #1 — feedback for duration > 120 | — |
| Issue #2 — regression test for 121 minutes | — |
| Branch(es) | — |
| Commits | — |
| Pull request | — |
| Reviewer and decision | — |
| Tests after the change | — |
| Final merge commit | — |
