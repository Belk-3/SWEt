# Issue #1 — checks on branch `fix/duration-feedback`

## Automated checks

| Check | Command | Baseline (`main`) | After the change |
| --- | --- | --- | --- |
| Unit tests | `npm test` | 77/77 passed | 77/77 passed (T5 now expects the new message) |
| Type check | `npm run typecheck` | passed | passed |
| Lint | `npm run lint` | 1 pre-existing error (`DAY_START` in `DayTimeline.tsx`) | same 1 pre-existing error, no new ones |
| Build | `npm run build` | passed | passed |

## UI check (dev server, now = 09:00, fictional booking 10:00–11:00)

The decision (reason code, available or not) must be identical before and after; only the text and field highlight may change.

| Start / duration / blocked | Reason code (before = after) | Headline before | Headline after | Duration field after |
| --- | --- | --- | --- | --- |
| 12:00 / 121 / no | INVALID_DURATION | Invalid input | Duration too long: 121 min (max 120) | red, "too long · max 120 minutes" |
| 12:00 / 120 / no | AVAILABLE | Available 12:00–14:00 | Available 12:00–14:00 | normal |
| 12:00 / 0 / no | INVALID_DURATION | Invalid input | Invalid input (unchanged, out of scope) | normal |
| 12:00 / 500 / no | INVALID_DURATION | Invalid input | Duration too long: 500 min (max 120) | red |
| 12:00 / 121 / yes | INVALID_DURATION | Invalid input | Duration too long: 121 min (max 120) | red |
| 09:30 / 121 / no | INVALID_DURATION | Invalid input | Duration too long: 121 min (max 120) | red |
| 08:00 / 121 / no | PAST_TIME (wins by priority) | Invalid input | Invalid input | red |
| 23:00 / 121 / no | INVALID_INPUT (ends after 24:00, wins by priority) | Invalid input | Invalid input | red |
| 10:30 / 60 / no | OVERLAP | Unavailable | Unavailable | normal |
| 11:00 / 60 / no | AVAILABLE (adjacent to 10:00–11:00) | Available 11:00–12:00 | Available 11:00–12:00 | normal |
| 12:00 / -5 / no | INVALID_DURATION | Invalid input | Invalid input (unchanged, out of scope) | normal |
| 12:00 / empty / no | INVALID_INPUT | Invalid input | Invalid input | normal |

Existing bookings stay unchanged: test T8 deep-compares the fixture after all checks.

Screenshots: `before_121.jpg`, `after_121.jpg`.

## Found, not fixed (out of scope for Issue #1)

- Duration 0 and negative values: message "End must be after start." and the field is not marked.
- Start 09:00, now 09:00, duration 0: reason code PAST_TIME, but the text talks about end/start (defect D2 from Practice 12).
- Empty duration: no explanation of what is missing.
