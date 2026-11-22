# Manual inspection of the Bolt change (before reading the agent's review)

Done by reading the downloaded export (`work/final/project`) and running checks locally, 19.11.2026.

| Check | Result |
|---|---|
| `canBook.ts`, `time.ts`, `preview.ts`, `canBook.test.ts` byte-identical to baseline (`cmp`) | ✅ unchanged → AC1 holds |
| `npm test` (local) | ✅ 59 passed, 5 files |
| `npm run typecheck` | ✅ |
| `npm run lint` | ❌ 1 error, pre-existing `DAY_START` (same as baseline) |
| `npm run build` | ✅ |

## Findings

| ID | Category | Severity | Where | Finding | Evidence |
|---|---|---|---|---|---|
| M1 | correctness (AC2/AC5) | high | `App.tsx` `handleExplain` | Stale explanation race: the clear-effect runs when inputs change, but a pending `explainAvailability` promise still calls `setExplanation` afterwards, so an explanation for the **old** slot can appear under the **new** status. | Code: no request id / cancellation; reproduced in the UI (see test cases T13). |
| M2 | correctness (AC2) | medium | `App.tsx` `handleExplain`: `minutesToHHMM(startMin ?? 0)` | An unparseable time is sent to the explainer as `"00:00"`, so the text mentions a time the student never entered (invented fact). | `repro.review.test.ts` "F-INVENTED" — passes (explanation contains `00:00`). |
| M3 | correctness | medium | `contract.ts` `HH_MM = /^([01]?\d|2[0-3]):[0-5]\d$/` | `24:00` is rejected although `canBook` accepts end = 1440, so a valid 22:00–24:00 slot always gets "Fallback explanation". | "F-24:00" — `validateInput` returns errors, `source === 'fallback'`. |
| M4 | reliability | low | `explainService.ts` — `fallbackExplanation(input)` is outside `try` | Unknown `reasonCode` → `TEMPLATES[code]` is `undefined` → throws instead of returning a safe fallback. Not reachable from the UI today (code always comes from `toReasonCode`). | "F-CRASH" — promise rejects. |
| M5 | performance | low | `explainService.ts` timer | `setTimeout` for the 3 s timeout is never cleared after success. | "F-TIMER" — `vi.getTimerCount() === 1` after a successful call. |
| M6 | maintainability | low | `reasonCode.ts` `PRIORITY` regexes | Reason codes are derived by regex over human-readable messages; changing a message text in `canBook` silently changes the code. | Code inspection; plausible, no failure today. |
| M7 | UX (AC5) | low | `ResultPanel.tsx` label | Fallback text is deterministic, but the box still says "AI-generated explanation (mock) · Fallback explanation". | Code inspection. |
