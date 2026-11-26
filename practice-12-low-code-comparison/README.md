# Practice 12 — Code-based vs low-code: the same checker built twice

The Smart Campus Room Availability Checker is built twice from **one common contract**
(`evidence/02_common_contract.md`, written before either implementation):

- **code-based** — React + TypeScript project in Bolt.new (continued from Practice 11), live demo: https://smart-campus-room-av-cfw5.bolt.host
- **low-code** — Microsoft Power Apps canvas app; the rule is one Power Fx expression. Power Apps has no public link on a university licence, so the app is shown here as its exported YAML source and preview screenshots.

Both get the same 8 tests (T1–T8). All booking data is fictional; nothing is booked or stored.

## Contract in one line
`start` (HH:MM) + `durationMinutes` (1–120) + `blocked` + simulated `now`, fixed booking `[10:00–11:00)` →
`{available, reasonCode, message}`; if several rules fail, the first one wins:
`INVALID_INPUT → PAST_TIME → INVALID_DURATION → BLOCKED → OVERLAP`.

## Result
| | Code-based (Bolt) | Low-code (Power Apps) |
|---|---|---|
| T1–T8 | 8/8 (live demo) + 77/77 unit tests | 8/8 (manual, Studio preview) |
| Edge cases (two rules fail at once) | v14: 80 of 1060 inputs wrong (defect D1) → v15: 0 | correct from the start |
| Responsive (375 px) | yes | no (fixed tablet canvas) |
| Automated tests | Vitest, typecheck, lint, build | none |
| Sharing | public URL | tenant users with a licence |

**D1** was found by `verification/contract_diff.test.ts`: a JavaScript copy of the Power Fx rule used as an
oracle against the AI-generated engine on 1060 inputs. Root cause: v14 classified `canBook`'s message texts
with regular expressions, and `canBook` skips the past-time check when end ≤ start. Bolt fixed it in v15
(direct priority checks, 4 regression tests).
**D2** (open, minor): v15 shows the right code but sometimes the old `canBook` text
(PAST_TIME with "End must be after start.").

## Contents
| Path | What |
|---|---|
| `baseline/` | Project before this practice (end of Practice 11, Bolt v13) |
| `code-based/` | Final code-based project (Bolt v15): `src/lib/validate.ts` → `availability.ts` → display-only UI |
| `low-code/` | Power Apps source: `Screen1_controls.pa.yaml` (select the screen in Studio's Tree view and press Ctrl+V) and `App.Formulas.fx` |
| `verification/` | Differential test: contract (Power Fx rule) vs code-based engine |
| `evidence/` | Time log, contract, Bolt prompts and responses, check logs, test table, security checklist, screenshots (`CB_*` code-based, `LC_*` low-code) |

```bash
cd code-based
npm ci
npm test && npm run typecheck && npm run build
npx vitest run --root ../verification --globals --silent=false   # differential test
```

`npm run lint` reports one pre-existing error (unused `DAY_START` in `DayTimeline.tsx`), left untouched on purpose.
