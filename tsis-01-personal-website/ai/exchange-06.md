---
id: 6
date: 2026-12-06
tool: Claude Code (Claude desktop app, Code tab), development session opened in the repository folder
model: claude-opus-5-5 (Claude Opus 5.5), effort: medium
stage: testing
---
## Prompt summary

I ask for at least 14 tests that cover every acceptance criterion plus navigation, responsive layouts, links, forms, accessibility, error handling, deployed-site checks and security. The tests are run on the deployed site with the cache bypassed, with honest PASS or FAIL results and the raw outputs saved as evidence. Two rows (Firefox and my phone) are left for me.

## Exact prompt

Sent on 2026-12-06 15:51:21 UTC.

```text
Testing stage (T6). The site is deployed at https://bekzhanm.freedev.app (commit 86309bf, assets ?v=2026-12-06.1).

Write docs/tests.csv with at least 14 tests, using exactly the template header (test_id,ac_id,category,steps,expected,actual,result,date,evidence,fix). Every AC-01 to AC-11 from docs/requirements.csv must appear at least once. Also cover:
- navigation;
- responsive layouts at 375, 768 and 1280 px;
- links: no broken links, no http:// assets;
- forms;
- accessibility: alt, labels, focus, contrast, html lang;
- error handling: the 404 page, and recovery after a dictionary load failure or InfinityFree's check;
- deployed-site checks: HTTPS, UTF-8 and Kazakh letters on the live site, meta tags, data-testid and data-section markers;
- security: no secrets or private data in the repository, external links with rel=noopener.

Run the tests yourself on the deployed site in the browser, bypassing the browser cache with a query string. Record the real result, PASS or FAIL, and do not mark anything PASS that you did not run. Put the raw output of your check scripts into docs/evidence/test-run.md and point the evidence column there (for example docs/evidence/test-run.md#t-05). Date: 2026-12-06.

Add two rows for me to run by hand, with the result left empty: Firefox on desktop (browser compatibility) and my phone (mobile check). I will fill them in.

Also fill the sections "Automated checks" and "HTTPS, input validation, secrets, authentication, failure handling, backup" in docs/04_testing.md. Do not touch other sections or other files. Do not commit. At the end, list the FAILs and anything suspicious.
```

## Complete response

The agent's messages are quoted in full and in order; tool calls are listed with their descriptions. The raw test outputs are in `docs/evidence/test-run.md`.

- Tool call (15:51): `Bash`: Read test template, testing doc and ACs

**Agent (15:51 UTC):**

The working tree is clean at `86309bf`. Starting with the repository checks:

- Tool call (15:51): `Bash`: Run repository checks and save output

**Agent (15:51 UTC):**

Most of this is clean, but the commit-history search found 7 lines matching `@icloud` or `+7` followed by a digit. I need to see what they are before deciding whether that's a privacy problem:

- Tool call (15:51): `Bash`: Show which commits contain the matches
- Tool call (15:52): `Bash`: Re-run history check without false positives

**Agent (15:52 UTC):**

The repository is clean. Now the live site, opened with a query string so the browser cache is bypassed:

- Tool call (15:52): `browser.navigate`: https://bekzhanm.freedev.app/?t=t6run1
- Tool call (15:52): `browser.resize_window`: resize to 1280x800
- Tool call (15:52): `browser.javascript_tool`: runs a check script in the page
- Tool call (15:52): `browser.javascript_tool`: runs a check script in the page

**Agent (15:52 UTC):**

My browser's language is Russian, so a Russian result after the reload proves little by itself. I'll also repeat it with KK, which can only come from the saved choice.

- Tool call (15:52): `browser.javascript_tool`: runs a check script in the page
- Tool call (15:52): `browser.javascript_tool`: runs a check script in the page
- Tool call (15:53): `browser.javascript_tool`: runs a check script in the page
- Tool call (15:53): `browser.javascript_tool`: runs a check script in the page
- Tool call (15:53): `browser.find`: Репозиторий University Information System
- Tool call (15:53): `browser.find`: OOP-Design
- Tool call (15:53): `browser.computer`: 
- Tool call (15:53): `browser.tabs_context`: 
- Tool call (15:53): `browser.resize_window`: resize to 375x812
- Tool call (15:53): `browser.javascript_tool`: runs a check script in the page
- Tool call (15:53): `browser.find`: Education link
- Tool call (15:53): `browser.read_console_messages`: 
- Tool call (15:53): `browser.javascript_tool`: runs a check script in the page
- Tool call (15:53): `browser.javascript_tool`: runs a check script in the page
- Tool call (15:53): `browser.find`: Education
- Tool call (15:53): `browser.browser_batch`: Chooses Education in the mobile menu; computer; javascript_tool; computer
- Tool call (15:53): `browser.javascript_tool`: runs a check script in the page
- Tool call (15:53): `browser.resize_window`: resize to 768x900
- Tool call (15:53): `browser.javascript_tool`: runs a check script in the page
- Tool call (15:53): `browser.resize_window`: resize to 1280x800
- Tool call (15:53): `browser.javascript_tool`: runs a check script in the page

## Output used

- `docs/tests.csv` (27 tests) and `docs/evidence/test-run.md`.
- The sections "Automated checks" and "HTTPS, input validation, secrets..." in `docs/04_testing.md`.
- Committed as `52046db`.

## Problems found

1. **T-11 FAIL.** The site text was right, but AC-11 said "no cookies".
2. **T-18 FAIL.** A browser that cached the page before `86309bf` showed the old version.
3. **Indirect evidence.** Some PASS results rest on indirect evidence: AC-06 (new tabs blocked in the test browser), AC-09 (`mailto:` intercepted, no real email app), T-19 (the redirect could not be observed directly).
4. **Not tested:** the fade-in and Lighthouse.
5. **My mistake.** In the same commit I added my Firefox screenshots with the browser's tabs and bookmarks visible. I removed them in `eb5c1df` and replaced them with cropped copies.

## Changes made

- AC-11 was reworded, and the re-test T-28 passed.
- I added T-29: one normal reload fixes T-18.
- I filled the manual rows from my own checks: T-26 in Firefox, T-27 on an iPhone 13 Pro in the Telegram browser and Safari (`eb5c1df`).
- The tester's result is in `docs/04_testing.md`.

## Verification sources

- `docs/evidence/test-run.md`.
- My screenshots in `docs/evidence/desktop/` and `docs/evidence/phone/`.
- The user test in `docs/04_testing.md`.
