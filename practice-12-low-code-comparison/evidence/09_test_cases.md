# Test cases — Task #05 (same 8 inputs on both implementations)

All tests: now = 09:00, bookings = [10:00–11:00], blocked = off unless stated.
Code-based = live demo https://smart-campus-room-av-cfw5.bolt.host (v15, bundle `index-CsruNIQ4.js`) + unit tests in `availability.test.ts`.
Low-code = Power Apps Studio preview (F5) of "Smart Campus Room Checker (low-code)". Low-code tests are **manual** (no Test Studio).

| # | Input | Expected | Code-based observed (live v15) | Low-code observed (Preview) | Result |
|---|---|---|---|---|---|
| T1 | 12:00 / 60 | AVAILABLE | "Available 12:00–13:00" · AVAILABLE (`CB_T1`) | "Available" · AVAILABLE · "Room is available for 12:00-13:00…" (`LC_T1`) | pass / pass |
| T2 | 10:30 / 60 | OVERLAP | "Unavailable" · OVERLAP · "Overlaps booking 10:00–11:00." (`CB_T2`) | "Unavailable" · OVERLAP (`LC_T2`) | pass / pass |
| T3 | 12:00 / 60, blocked on | BLOCKED | "Unavailable" · BLOCKED · "Room is blocked (maintenance)." (`CB_T3`) | "Unavailable" · BLOCKED (`LC_T3`) | pass / pass |
| T4 | 12:00 / 0 | INVALID_DURATION | "Invalid input" · INVALID_DURATION · "End must be after start." (`CB_T4`) | "Invalid input" · INVALID_DURATION · "Duration must be between 1 and 120 minutes (you entered 0)." (`LC_T4`) | pass / pass (code-based wording weaker, see D2) |
| T5 | 12:00 / 121 | INVALID_DURATION | "Invalid input" · INVALID_DURATION · "Maximum duration is 120 minutes — you selected 121." (`CB_T5`) | "Invalid input" · INVALID_DURATION (`LC_T5`) | pass / pass |
| T6 | 08:00 / 30 | PAST_TIME | "Invalid input" · PAST_TIME · "Start must be after the current time 09:00." (`CB_T6`) | "Invalid input" · PAST_TIME (`LC_T6`) | pass / pass |
| T7 | 11:00 / 60 | AVAILABLE (adjacent) | "Available 11:00–12:00" · AVAILABLE (`CB_T7`) | "Available" · AVAILABLE (`LC_T7`) | pass / pass |
| T8 | after T1–T7 | bookings still exactly [10:00–11:00] | timeline still shows one booking 10:00–11:00; unit test T8 asserts `bookings` equals `[[600, 660]]` | header "count = 1 · checks run: 8", booking 10:00-11:00 (`LC_T8`) | pass / pass |

**Score: code-based 8/8, low-code 8/8.**

## Extra cases (found by the differential test, defect D1)

| Input | Expected | Code-based v14 | Code-based v15 | Low-code |
|---|---|---|---|---|
| 08:00 / 0 | PAST_TIME | INVALID_DURATION ✗ | PAST_TIME ✓ (live, `CB_D1_…`) | PAST_TIME ✓ (`LC_D1_08-00…`) |
| 08:00 / -30 | PAST_TIME | INVALID_DURATION ✗ | PAST_TIME ✓ (unit test R2) | PAST_TIME ✓ (same rule) |
| 00:00 / -30 | PAST_TIME | INVALID_INPUT ✗ | PAST_TIME ✓ (unit test R3) | PAST_TIME ✓ (`LC_D1_00-00…`) |
| 24:00 / 0 | INVALID_INPUT | INVALID_DURATION ✗ | INVALID_INPUT ✓ (unit test R4) | INVALID_INPUT ✓ (`LC_D1_24-00…`) |
| `<script>alert(1)</script>` / 60 | INVALID_INPUT | INVALID_INPUT ✓ | INVALID_INPUT ✓ | INVALID_INPUT ✓ (`LC_SEC_…`) |

Differential test (1060 input combinations, `verification/contract_diff.test.ts`): v14 **80** disagreements → v15 **0**.

## Open issue D2 (not fixed, minor)
Code-based v15 shows the correct reason code, but the bullet text under it comes from the old `canBook` reasons.
For 08:00 / 0 the code is PAST_TIME while the text says "End must be after start." (T4 shows the same text for duration 0).
The user never typed an end time, so AC6 ("understandable feedback") is only partly met. Proposed fix: build the message from `reasonCode` in `availability.ts`, as the low-code app does.
