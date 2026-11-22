# Feature contract — "Explain availability"

**User story.** As a student, I want a short explanation of room availability so I understand the decision.

## Flow and trust boundary

```
Student input (start, end, simulated now, blocked)
   │  validation (hhmmToMinutes)               ── untrusted user data
   ▼
canBook()  ── deterministic rule engine, SINGLE SOURCE OF TRUTH
   │  CanBookResult { available, reasons[] }
   ▼
toReasonCode()  ── AVAILABLE | INVALID_TIME | PAST_TIME | TOO_LONG | BLOCKED | OVERLAP
   │  ExplainInput { roomLabel, start, end, isAvailable, reasonCode }   (no personal data)
   ▼
explainAvailability()  ── validateInput → LLM adapter (timeout) → validateOutput
   │        │
   │        └─ MOCK adapter in class (no network, no key). A real adapter would run
   │           server-side only; the API key never reaches the browser.
   ▼
{ explanation, source: 'llm' | 'fallback' }  ── shown in a grey "AI-generated, not a
                                                 booking confirmation" box under the
                                                 unchanged green/red status
```

The LLM only **explains** `isAvailable` + `reasonCode`. It never receives the booking list, never decides availability and cannot change bookings.

## Inputs / outputs

| | Field | Rule |
|---|---|---|
| In | `roomLabel` | non-empty, ≤ 80 chars |
| In | `start`, `end` | `HH:MM`, 00:00–24:00 |
| In | `isAvailable` | boolean from `canBook` |
| In | `reasonCode` | one of the six codes |
| Out | `explanation` | non-empty, ≤ 300 chars, ≤ 2 sentences, must not contradict `isAvailable` |

## Acceptance criteria (from the practice)

- **AC1** Existing availability and overlap rules remain unchanged.
- **AC2** The explanation agrees with the deterministic result; no invented booking details.
- **AC3** Empty, malformed or overly long input is rejected.
- **AC4** API timeout, error or unavailable key produces a safe fallback.
- **AC5** A user can distinguish the generated explanation from the confirmed booking status.

## Failure behaviour

| Failure | Behaviour |
|---|---|
| invalid input | no model call; fallback text from reason code |
| adapter error / missing key | fallback text, label "Fallback explanation" |
| timeout (3 s) | fallback text, label "Fallback explanation" |
| output invalid or contradicts status | discarded, fallback text |
| any failure | green/red status and booking data never change |
