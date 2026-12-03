# Test table — Issue #2 (regression test for 121 minutes)

Branch: `test/duration-121` · Test file: `src/lib/duration.regression.test.ts`
Fixture: one fictional booking 10:00–11:00, current time 09:00, start 12:00 unless stated.

| # | Case | Input | Expected | Observed | Result |
|---|------|-------|----------|----------|--------|
| 1 | Duration 0 | 12:00, 0 min | unavailable, `INVALID_DURATION` | unavailable, `INVALID_DURATION` | pass |
| 2 | Duration 120 (upper bound) | 12:00, 120 min | available, `AVAILABLE` | available, `AVAILABLE` | pass |
| 3 | Duration 121 | 12:00, 121 min | unavailable, `INVALID_DURATION` | unavailable, `INVALID_DURATION` | pass |
| 4 | Both sources agree (0/120/121) | `canBook` vs `checkAvailability` | same decision and reason code | same | pass |
| 5 | Overlap | 10:30, 60 min | unavailable, `OVERLAP` | unavailable, `OVERLAP` | pass |
| 6 | Blocked room | 12:00, 60 min, blocked | unavailable, `BLOCKED` | unavailable, `BLOCKED` | pass |
| 7 | Adjacent after booking | 11:00, 60 min | available | available | pass |
| 8 | Adjacent before booking | 09:30, 30 min | available | available | pass |
| 9 | Bookings unchanged | all checks above | fixture still `[[600, 660]]` | unchanged | pass |

## Test runs

| Run | Command | Result | Log |
|-----|---------|--------|-----|
| Before (baseline `8b71f2b`, `main`) | `npm test` | 77/77 passed | `test_before.txt` |
| After (`test/duration-121`) | `npm test` | 87/87 passed | `test_after.txt` |
| After | `npm run typecheck` | passed | `test_after.txt` |
| After | `npm run build` | passed | `test_after.txt` |
| After | `npm run lint` | **1 error**, pre-existing on `main`: unused `DAY_START` in `src/components/DayTimeline.tsx:9`. Not touched (out of scope). | `test_after.txt` |

## Does the test catch regressions?

Each change below was applied temporarily, the new test file was run, then the change was reverted with `git checkout`.

| Injected bug | Tests failing |
|--------------|---------------|
| `canBook.ts`: limit `> 120` → `> 121` | 1 of 10 |
| `availability.ts`: limit `> 120` → `> 121` | 2 of 10 |
| `availability.ts`: `duration <= 0` → `duration < 0` (allows 0) | 2 of 10 |

Without test #4, the first bug was **not** caught: the 120-minute limit is written twice
(`availability.ts:56` decides, `canBook.ts` builds the reason text), and `AGENTS.md`
says `canBook.ts` should be the single source of truth. Test #4 guards against the two drifting apart.
