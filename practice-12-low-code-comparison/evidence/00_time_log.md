# Time log — Practice work #12 (measured, local time UTC+5)

Each line: date time | track | phase (setup / implementation / debugging / testing) | event

26.11.2026 15:09 | both | — | assignment PDF downloaded
26.11.2026 15:12 | both | analysis | requirements analysed, practice folder created
26.11.2026 15:22 | code | setup | Bolt project opened (already signed in), baseline copy + npm ci
26.11.2026 15:35 | code | testing | baseline checks run, baseline screenshot saved
26.11.2026 15:37 | both | analysis | common contract written (02_common_contract.md)
26.11.2026 15:41 | code | implementation | prompt sent to Bolt (Standard mode)
26.11.2026 15:42 | low-code | setup | Power Apps opened (already signed in with university account, Default environment)
26.11.2026 15:44 | low-code | implementation | blank canvas app created; control versions read via View code
26.11.2026 15:49 | low-code | implementation | Screen1 written as Power Fx YAML (work/powerapps/Screen1_controls.pa.yaml); Bookings named formula typed in App.Formulas (ru-locale separators)
26.11.2026 15:50-15:55 | low-code | debugging | paste failed twice: (1) built-in browser has no clipboard access for my automation -> user pasted manually; (2) PA1001 YamlInvalidSyntax at (22,44): ': ' inside a plain scalar -> switched to block scalars
26.11.2026 15:55 | low-code | implementation | YAML pasted successfully by user
26.11.2026 15:56 | low-code | debugging | first preview click looked like no-op (screenshot taken before re-render); verified in editor that OnSelect works
26.11.2026 15:56-15:57 | low-code | testing | T1-T8 + script-tag DAST check run in Preview, screenshots saved
26.11.2026 15:41-15:46 | code | implementation | Bolt agent worked on the prompt (v14 'Update availability to duration-based model'); Bolt itself ran tests/typecheck/lint/build and fixed 2 own issues (T4 code mapping, unused imports) = debugging inside Bolt
26.11.2026 16:00 | code | testing | v14 exported (zip) for independent local verification
26.11.2026 16:01 | code | testing | local re-run of v14: 73/73 tests, typecheck ok, lint 1 pre-existing error, build ok, audit 0
26.11.2026 16:02 | code | testing | differential check vs contract: 80/1060 disagreements (priority when 2 rules fail) -> defect D1
26.11.2026 16:03 | code | debugging | D1 fix prompt sent to Bolt (08_bolt_fix_prompt_D1.txt)
26.11.2026 16:04-16:05 | low-code | testing | D1 edge cases run live in Preview: 08:00/0 -> PAST_TIME, 24:00/0 -> INVALID_INPUT, 00:00/-30 -> PAST_TIME (3/3 match the contract; screenshots LC_D1_*)
26.11.2026 16:03-16:05 | code | debugging | Bolt agent fixed D1 (v15 'Fix availability logic and remove dead code'): 3 files changed, +4 regression tests
26.11.2026 16:06-16:12 | code | — | Bolt tab stopped responding in the built-in browser (not counted as work time)
26.11.2026 16:13-16:15 | code | testing | v15 exported, local re-run 77/77, typecheck ok, lint 1 pre-existing error, build ok, audit 0; differential check 0/1060 disagreements
26.11.2026 16:16 | code | — | v15 published (Bolt Update to the existing bolt.host URL), human-approved after verification
26.11.2026 16:17-16:19 | code | testing | live demo: bundle = local v15 build (index-CsruNIQ4.js); T1-T7 + D1 edge case run, screenshots CB_*; 375 px mobile width: no horizontal scroll
