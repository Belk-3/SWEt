# Practice 11 — "Explain availability": a small AI-enabled feature

Adds a button to the Smart Campus Room Availability Checker that shows a short AI explanation of an **already computed** availability result. The rule engine (`canBook`) still decides; the AI only explains.

## Design
```
input → hhmmToMinutes → canBook() → toReasonCode() → explainAvailability()
                        (decides)                      validateInput → adapter (3 s timeout) → validateOutput
                                                       └─ any failure → deterministic fallback text
```
- **Mock adapter only** — no network calls and no API keys in the browser; the `MockAdapter` interface is the seam for a future server-side LLM.
- **Output contract** — ≤ 300 characters, ≤ 2 sentences, must not contradict the status; otherwise a labelled *Fallback explanation* is shown.
- UI labels the text "AI-generated explanation (mock) — not a booking confirmation".

## Process
1. Feature contract and test cases written first (`evidence/02_feature_contract.md`, `09_test_cases.md`).
2. Implementation by Bolt.new from a structured prompt (`01`, `04`); prompt variants compared (`03`).
3. Manual review + agentic review (`06`, `07`); findings reproduced with tests (`src/repro.review.test.ts`).
4. Fixes by Bolt (`08`, `10`): 24:00 rejected by the contract, stale explanation after an input change (race), invented times.
5. Every stage verified locally — tests 26 → 59 → 62, typecheck and build pass (`baseline_checks.txt`, `after_feature_checks.txt`, `after_fix_checks.txt`).

## Contents
| Path | What |
|---|---|
| `baseline/` | Project before the feature (end of Practice 10) |
| `final/` | Project with the feature and fixes |
| `evidence/` | Prompts, Bolt responses, reviews, test cases, check logs, screenshots T01–T11 |

```bash
cd final
npm ci
npm test && npm run typecheck && npm run build
```

Note: `final/src/repro.review.test.ts` holds the reviewer's reproduction tests, which assert the bugs *as found*. After the fixes one of them (`F-24:00`) fails because the bug no longer exists, so `npm test` in `final/` reports 67 passed / 1 failed. This stale test was turned into a regression test in [`assignment-05`](../assignment-05), where the work continues. All booking data is fictional.
