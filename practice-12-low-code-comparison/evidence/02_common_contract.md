# Common contract — Smart Campus Room Availability Checker

One sheet for **both** implementations (code-based in Bolt.new, low-code in Power Apps).
Written before implementation; neither track may change it.

## User story
As a **student**, I want to choose a future start time and a duration for the study room,
so that I immediately see whether the room is **Available** or **Unavailable** and why —
without creating or changing any booking.

## Fixed fictional data (identical in both tracks)
| Item | Value |
|---|---|
| Room | Room B-204 · Lab · 30 seats (fictional) |
| Day | one day only; times are `HH:MM`, 00:00–24:00 |
| Existing bookings | **10:00–11:00** (read-only, the same single booking as the Practice 11 baseline) |
| Simulated current time ("now") | input, default **09:00** — makes AC1 tests reproducible |
| Blocked flag | input, default **off** |

No real personal data, login, payment, backend or production database.

## Inputs
| Input | Type | Rule |
|---|---|---|
| `start` | text `HH:MM` | must parse as a time of the same day |
| `durationMinutes` | whole number | 1–120 |
| `blocked` | boolean | room status (maintenance) |
| `now` | text `HH:MM` | simulated current time |
| `bookings` | list of `[start, end)` | fixed, read-only |

`end = start + durationMinutes`. Intervals are half-open `[start, end)`:
two slots overlap only if `start < bookingEnd AND bookingStart < end`, so touching ends are **not** an overlap.

## Outputs
| Output | Values |
|---|---|
| `available` | `true` / `false` |
| `reasonCode` | `AVAILABLE`, `INVALID_INPUT`, `PAST_TIME`, `INVALID_DURATION`, `BLOCKED`, `OVERLAP` |
| `message` | visible, human-readable text for the code |

If several rules fail, `reasonCode` is the **first** one in this order:
`INVALID_INPUT` → `PAST_TIME` → `INVALID_DURATION` → `BLOCKED` → `OVERLAP`.
The first three are **validation errors** (shown as "Invalid input"); `BLOCKED` and `OVERLAP` are **Unavailable**.

| Code | Message (meaning) |
|---|---|
| `AVAILABLE` | Room is available for the selected slot. |
| `INVALID_INPUT` | Start must be in HH:MM format / duration must be a whole number / slot must end by 24:00. |
| `PAST_TIME` | Start must be after the current time. |
| `INVALID_DURATION` | Duration must be between 1 and 120 minutes. |
| `BLOCKED` | Room is blocked (maintenance). |
| `OVERLAP` | Overlaps existing booking 10:00–11:00. |

## Acceptance criteria (unchanged from the assignment)
- **AC1** Start time must be in the future (strictly after "now").
- **AC2** Duration must be greater than zero and at most 120 minutes.
- **AC3** Overlapping bookings are unavailable.
- **AC4** Blocked room is unavailable.
- **AC5** Display a clear decision without changing existing bookings.
- **AC6** Invalid input receives understandable feedback.

## Common test inputs (prepared before implementation)
All tests: `now = 09:00`, bookings = `[10:00–11:00]`, `blocked = off` unless stated.

| # | Start | Duration | Blocked | Expected `available` | Expected `reasonCode` | AC |
|---|---|---|---|---|---|---|
| T1 | 12:00 | 60 | off | true | AVAILABLE | AC5 |
| T2 | 10:30 | 60 | off | false | OVERLAP | AC3 |
| T3 | 12:00 | 60 | **on** | false | BLOCKED | AC4 |
| T4 | 12:00 | 0 | off | false | INVALID_DURATION (validation error) | AC2, AC6 |
| T5 | 12:00 | 121 | off | false | INVALID_DURATION (validation error) | AC2, AC6 |
| T6 | 08:00 | 30 | off | false | PAST_TIME (validation error) | AC1, AC6 |
| T7 | 11:00 | 60 | off | true | AVAILABLE (adjacent to 10:00–11:00) | AC3 |
| T8 | after T1–T7 | — | — | bookings still exactly `[10:00–11:00]` (1 item) | — | AC5 |
