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

## Trace

| Step | Issue #1 — feedback for duration > 120 | Issue #2 — regression test for 121 minutes |
| --- | --- | --- |
| Issue (owner, label) | [#1](https://github.com/Belk-3/SWEt/issues/1) (`Belk-3`, `enhancement`) | [#2](https://github.com/Belk-3/SWEt/issues/2) (`kuwloveu`, `test`) |
| Branch | `fix/duration-feedback` | `test/duration-121` |
| Commit | [`af0a214`](https://github.com/Belk-3/SWEt/commit/af0a214f8f7fd7244b4143eed44df88bf478809a) | [`1355e68`](https://github.com/Belk-3/SWEt/commit/1355e68297e81c743d9e5d9b1ade93b3e02b11c9) |
| Pull request | [#4](https://github.com/Belk-3/SWEt/pull/4) | [#3](https://github.com/Belk-3/SWEt/pull/3) |
| Reviewer and decision | `kuwloveu` — approved, 3 line comments | `Belk-3` — approved (submitted 1 min after the merge) |
| Tests on the PR head | 77/77, typecheck and build pass | 87/87, typecheck and build pass |
| Merge | 03.12 16:39 by `kuwloveu`, closes #1 | 03.12 16:39 by `Belk-3`, closes #2 |

Baseline commit: `8b71f2b`. Both PRs merged: `7c336fd` — 87/87 tests, typecheck and build pass, lint has the 1 pre-existing error.

## Evidence

| File | What |
| --- | --- |
| `evidence/01_fix_duration_feedback_checks.md` | Issue #1: automated checks and UI table before/after (16 inputs) |
| `evidence/before_121.jpg`, `evidence/after_121.jpg` | Validation message for 121 minutes before and after |
| `evidence/test_table.md`, `test_before.txt`, `test_after.txt` | Issue #2: expected vs observed, test logs |
| `evidence/ai_review.md` | Simulated AI review (security, performance, tests), each finding verified |
| `evidence/agent_task.md` | Background-agent task for Issue #2 with safeguards, approval and rollback |
| `evidence/reflection.md` | What collaboration prevented or improved |
