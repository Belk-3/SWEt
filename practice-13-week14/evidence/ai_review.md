# AI-agent review log (Task 07)

| | |
| --- | --- |
| Tool | Claude Code (Claude desktop app, Code tab) |
| Model | Claude Opus 5.5 (`claude-opus-5-5`) |
| Date | 03.12.2026 |
| Mode | Read-only: the AI did not edit PR code. Each finding was checked in a temporary copy of `main` (mutation runs, build, grep), then the copy was deleted. |
| Scope | PR #4 `fix/duration-feedback` (`af0a214`, Issue #1) and PR #3 `test/duration-121` (`1355e68`, Issue #2); merged `main` = `7c336fd` |
| Timing | Done **after** both PRs were merged (16:39). Findings below are follow-ups, not merge blockers after the fact. |

Three simulated reviewer roles: **security**, **performance**, **tests**.
Status: **confirmed** = reproduced by a command; **unverified** = plausible, not proven; **unsupported** = checked and not true.

## Findings

| ID | Role | File:line | Finding | Severity | How it was checked | Status |
| --- | --- | --- | --- | --- | --- | --- |
| S1 | security | `availability.ts:32`, `ResultPanel.tsx:83` | New message interpolates user input into the page → XSS? | — | The value is a number (`endMin - startMin` from `parseInt`), rendered by React as text; `git grep` finds no `dangerouslySetInnerHTML`, `innerHTML` or `eval` in `src` | unsupported |
| S2 | security | both diffs | Secrets or credentials added | — | `git diff 8b71f2b origin/main` scanned for key/token/password/private-key patterns: only match is `agent_task.md` forbidding secrets | unsupported |
| S3 | security / privacy | merge commit `7c336fd` | Merge of PR #4 was made from the web UI with a personal e-mail instead of the GitHub noreply address; it is now public in `main` history | low | `git log --format='%h %ae' 8b71f2b..origin/main` | confirmed |
| P1 | performance | `BookingForm.tsx:4` | Importing `availability.ts` into the form pulls extra code into the bundle | low | `vite build`: JS 166.80 → 167.06 kB (+0.26 kB), CSS 22.13 → 22.32 kB; `canBook` was already in the bundle via `App.tsx` | confirmed, negligible |
| P2 | performance | `BookingForm.tsx:78` | Extra check on every render | — | One comparison of an already parsed number; no loops or network | unsupported |
| P3 | performance | `duration.regression.test.ts:40,43` | `run()` is called twice for the same input in one test | nit | Code reading; 87 tests run in < 1 s | confirmed, negligible |
| T1 | tests | `availability.test.ts:40` | Only 121 checks the new headline, so a hard-coded "121" would pass | medium | Mutation M1: `durationTooLongMessage` returns a fixed "121 min" → **87/87 still pass** | confirmed |
| T2 | tests | `BookingForm.tsx:78–130` | Red field and "too long" hint have no automated test (project has no component-test library) | medium | Mutation M5: `durationTooLong = false` → **87/87 still pass**; `package.json` has no testing-library/jsdom | confirmed |
| T3 | tests | `duration.regression.test.ts:8,43` | Comment says the tests do not depend on message text, but the agreement test uses `toReasonCode`, which classifies `canBook` texts by regex (`reasonCode.ts:9`) | low | Mutation M4: reword the `canBook` max-duration text, logic unchanged → agreement test fails (plus 2 `canBook` text tests) | confirmed |
| T4 | tests | `duration.regression.test.ts:39–44` | Regression tests catch a changed limit in either place | — (positive) | M2 `MAX_DURATION_MIN = 121` → 3 tests fail; M3 limit 121 only in `canBook.ts` → 2 fail (one of them the new agreement test) | confirmed |
| T5 | tests / UX | `BookingForm.tsx:78`, `availability.ts:44–54` | For 23:00 / 121 the field says "too long" while the headline is "Invalid input" (end after 24:00 wins by priority). Confusing or helpful? | low | Seen in the UI check; whether it is a defect is a product decision | unverified |
| T6 | maintainability | `canBook.ts:59–60`, `BookingForm.tsx:129`, `mockAdapter.ts:17` | The 120 limit is still written as a literal in 3 places besides `MAX_DURATION_MIN` | low | `git grep` on `main` | confirmed (also raised by the human reviewer on PR #4) |

Mutation runs (all on a temporary copy of `7c336fd`, restored after each run):

| Run | Change | Result |
| --- | --- | --- |
| M0 | none | 87/87 pass |
| M1 | headline number hard-coded to 121 | 87/87 pass → gap (T1) |
| M2 | `MAX_DURATION_MIN = 121` | 3 fail |
| M3 | `canBook.ts` limit `> 121` | 2 fail |
| M4 | `canBook.ts` text reworded, same logic | 3 fail → text coupling (T3) |
| M5 | field highlight disabled | 87/87 pass → gap (T2) |

## Comparison with the human review

- The human reviewer of PR #4 raised T1 (test for 500) and T6 (limit in several places) and asked the T5 question before the AI did. The AI confirmed both with mutation runs.
- The AI added S3, T2 and T3, which the human reviews did not mention.
- No AI claim was accepted without a command that reproduces it; S1, S2 and P2 were rejected after checking.

## Suggested follow-ups (not done)

1. Add a test for a second duration (e.g. 500) to the headline check — closes T1.
2. Use `MAX_DURATION_MIN` in `canBook.ts`, the form hint and the explain text — closes T6.
3. Fix the comment in `duration.regression.test.ts` or compare decisions without `toReasonCode` — closes T3.
4. Decide on T5 (show the field hint only when the reason code is `INVALID_DURATION`, or keep it).
5. Turn on "Keep my email addresses private" in GitHub settings before the next web-UI merge — prevents S3.
