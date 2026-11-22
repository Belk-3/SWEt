# Task 6 — Agentic code review (Bolt Agent, read-only) and human verification

Prompt: `05_bolt_review_prompt.txt`. Bolt read all in-scope files; it stated that it **did not run** any command
("all claims below are from reading source"). Note: my prompt pointed the reviewer at "async/state races" and "24:00"
because I had already spotted those in manual inspection (`06_manual_review.md`) — so F-1/F-2 were not discovered
independently by the agent.

## Agent findings (condensed from the Bolt reply)

| ID | Category | Agent severity | Where | Claim |
|---|---|---|---|---|
| F-1 | correctness, AC2/AC3 | medium-high | `contract.ts:24` `HH_MM` | `24:00` rejected → a valid 23:00–24:00 slot always gets a fallback |
| F-2 | correctness / async race, AC2 | medium | `App.tsx:81-103` | no cancellation: an in-flight explanation for old inputs overwrites the cleared box after inputs change |
| F-3 | correctness, AC4 | medium | `explainService.ts:33-34`, `mockAdapter.ts` | fallback text bypasses `validateOutput`; inconsistent `{isAvailable:false, reasonCode:'AVAILABLE'}` yields "is available" |
| F-4 | correctness, AC2 | low-medium | `App.tsx:89-90` `minutesToHHMM(startMin ?? 0)` | malformed input is replaced by `00:00` → explanation quotes a time the user never entered |
| F-5 | security / AC2 | low | `contract.ts:84` | contradiction check only matches "is available"/"is free" → evadable by a real LLM |
| F-6 | performance | low | `explainService.ts:24-26` | timeout `setTimeout` never cleared |
| F-7 | maintainability | low | `prompt.ts` | `SYSTEM_PROMPT` not imported anywhere (dead code until a real adapter exists) |
| F-8 | tests | low | `contract.test.ts`, `explainService.test.ts` | no tests for 24:00 or for the fallback being non-contradicting |
| F-9 | UX | low | `ResultPanel.tsx:106-117` | "Simulate AI failure" select ships to end users; hide behind `import.meta.env.DEV` |

Agent AC verdict: AC1 pass, AC2 conditional, AC3 pass except 24:00, AC4 conditional (F-3), AC5 pass.

## Human verification

Reproductions: `work/final/project/src/repro.review.test.ts` (local only, not pushed to Bolt) →
`review_repro_output.txt`: **6 passed** = each asserted faulty behaviour actually happens.

| ID | Verdict | How verified |
|---|---|---|
| F-1 | **Confirmed** | repro "F-24:00": `canBook(1320,1440,…)` available, `validateInput` returns errors, `source === 'fallback'`; UI test T11 |
| F-2 | **Confirmed** | code inspection + UI test T13 (timeout mode, change start during "Explaining…" → stale text for the old slot appears) |
| F-3 | **Confirmed (service level)** | repro "F-3": fallback contains "is available" for `isAvailable:false`. Not reachable from the UI (both values come from the same `canBook` result) → low real impact |
| F-4 | **Confirmed** | repro "F-INVENTED": explanation contains `00:00`; same as my manual M2 |
| F-5 | **Plausible / unverified for real LLM** | repro "F-5": "You can book this available slot now." passes `validateOutput` for an unavailable result. The mock never produces such text, so no failure in the current app |
| F-6 | **Confirmed** | repro "F-TIMER": `vi.getTimerCount() === 1` after a successful call |
| F-7 | **Confirmed** (by design) | `grep SYSTEM_PROMPT src` → only `prompt.ts`. Intentional: the mock is template-based; prompt is reserved for a server-side adapter |
| F-8 | **Confirmed** | no test contains `24:00`; no fallback-contradiction test |
| F-9 | **Unsupported (rejected)** | The select was an explicit requirement for the classroom demo (Task 5 needs to show error/timeout in the published app). Hiding it in production would make the live-demo failure tests impossible. Kept, and it only changes the mock, never the booking status |

## Comparison with my manual inspection

| Mine | Agent | Note |
|---|---|---|
| M1 race | F-2 | both; I rated it high, agent medium |
| M2 `00:00` | F-4 | both |
| M3 `24:00` | F-1 | both |
| M4 unknown reasonCode crash | — | **missed by the agent** |
| M5 timer | F-6 | both |
| M6 regex over message text | — | missed by the agent |
| M7 "AI-generated" label on fallback | — | missed by the agent |
| — | F-3 inconsistent input fallback | **missed by me** |
| — | F-5 weak contradiction check | missed by me |
| — | F-7, F-8, F-9 | agent only |

## Selected for repair (Task 7)

1. **F-2 stale explanation race** — the only finding that shows a wrong explanation *next to a different status* in the
   real UI (breaks AC2 and the "explanation never contradicts the deterministic decision" rule).
2. **F-1 `24:00` rejected** — a valid, available slot is always labelled "Fallback explanation"; reachable in normal use,
   and the contract disagrees with `time.ts`/`canBook` (AC1 says 00:00–24:00).

F-4 is the runner-up (also invented detail, but only on already-invalid input where the red reasons are shown).
