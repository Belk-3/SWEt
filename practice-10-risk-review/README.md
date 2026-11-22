# Practice 10 — Risk Review of AI-assisted software

Read-only risk review of the Smart Campus Room Availability Checker (continued from Practice 09) with Bolt.new in Plan mode, independent local verification, and two minimal mitigations.

## What was done
1. **Baseline** — bookmarked Bolt checkpoint, exported and checked locally: tests 20/20, typecheck and build pass, lint 1 error (`DAY_START` unused), `npm audit --omit=dev` 1 high (`ws` via an unused Supabase client).
2. **Read-only review** — Bolt in Plan mode (cannot edit files) proposed 12 risks; each was checked against the code and classified as confirmed / plausible / unsupported.
3. **Two mitigations for the top confirmed risks (score 6 each):**
   - **R1 correctness** — an invalid simulated "now" was silently treated as 09:00, so the timeline showed the slot as valid while the panel said *Unavailable*. Fixed with a pure helper `previewCandidate()` (marks the preview invalid when "now" is invalid) and 6 regression tests.
   - **R2 supply chain** — the unused `@supabase/supabase-js` left from the template pulled in a high-severity `ws` advisory. Removed; `npm audit --omit=dev` → 0.
   - Plus an approved `AGENTS.md` patch (no secrets, no database SDKs, no deploys without approval, all four checks, human review gate) and removal of its duplicate copy in `src/`.
4. **Re-verification** — tests 20 → 26 passed, typecheck and build pass, production audit 0; app checked on desktop and mobile.

## Contents
| Path | What |
|---|---|
| `smart-campus/` | Project after the mitigations (Vite + React + TypeScript + Vitest) |
| `before-after/` | `AGENTS.before.md` → `AGENTS.after.md`, `App.before.tsx`, `mitigation_App.diff` |
| `evidence/` | Check logs before/after (`01_baseline_checks.txt`, `05_after_mitigation_checks.txt`), repository inventory, screenshots of the Bolt review and of the app before/after the fix |

```bash
cd smart-campus
npm ci
npm test && npm run typecheck && npm run build
```

The lint error is a known pre-existing issue that was intentionally left out of scope. All booking data is fictional.
