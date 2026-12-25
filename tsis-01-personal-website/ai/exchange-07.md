---
id: 7
date: 2026-12-06
tool: Claude Code (Claude desktop app, Code tab), development session opened in the repository folder
model: claude-opus-5-5 (Claude Opus 5.5), effort: medium
stage: review
---
## Prompt summary

I ask the agent to act as a code reviewer: 6 to 10 findings, checked against the requirements, security, accessibility, maintainability and the hosting provider's behaviour, with no file changes. In a second message I give my decision on each finding (6 accepted, 1 corrected, 1 rejected) and ask it to apply them together with defect D-06.

This exchange was written up on 26 December 2026 from the exported session transcript. It was not part of the submitted release `v1.0`.

## Exact prompt

Sent on 2026-12-06 16:27:30 UTC.

````text
Review stage (T7). Act as a code reviewer for this repository. Do not change any files yet.

Context: AGENTS.md, docs/requirements.csv (FR, NFR, AC), docs/02_content_privacy.md, docs/03_design.md and docs/tests.csv; the code in src/, live at https://bekzhanm.freedev.app.

Review the code against:
- the requirements and acceptance criteria;
- security: HTTPS, input handling, how the mailto: link is built, external links, secrets;
- accessibility (WCAG 2.1 AA);
- maintainability: duplication, naming, comments, the asset version string, JSON key parity;
- InfinityFree's behaviour: the security check and caching.

Give a numbered list of 6 to 10 concrete findings. For each: ID (R-01, R-02, ...), file and line, the problem, why it matters, a suggested fix, severity (high, medium or low) and how I can verify it. Mark the findings you are not sure about. Do not pad the list: if something is fine, say so.
````

## Complete response

The agent's messages are quoted in full and in order; tool calls are listed with their descriptions. The contact address and local paths are masked.

- Tool call (16:27): `ccd_turn.update_plan`
- Tool call (16:27): `Bash`: Show i18n.js with line numbers
- Tool call (16:27): `Bash`: Show the head of index.html and grep its key markup
- Tool call (16:28): `Bash`: Check API use, focus and reveal CSS, form markup, versions and repeated email
- Tool call (16:28): `Bash`: Compare i18n keys used in HTML with the JSON dictionaries
- Tool call (16:28): `Bash`: Check new-tab hints, project and contact markup, colours and the skip link CSS

**Agent (16:29 UTC):**

I'm reviewing the code now. The i18n, form, CSS and key checks are done, and I'm collecting exact line numbers for the findings.

- Tool call (16:29): `ccd_turn.update_plan`
- Tool call (16:29): `Bash`: Find line numbers for requirements, privacy text and design notes
- Tool call (16:29): `ccd_turn.wrap_up`

**Agent (16:29 UTC):**

I found 8 problems, none high: 3 medium and 5 low. Findings marked **(not sure)** need your test to confirm them. I haven't changed any files.

## Findings

**R-01: AC-11, NFR-04 and the design doc say "no cookies", but the site has one (medium)**
- **Where:** `docs/requirements.csv:42` (AC-11), `:18` (NFR-04), `docs/03_design.md:59`, versus `src/index.html:411` (privacy text).
- **Problem:** the documents promise no cookies at all. The live site has InfinityFree's `__test` cookie, and the privacy text correctly says so. This is why T-11 is a FAIL.
- **Why it matters:** the automated checks and your teacher read AC-11 as written, so the requirement, the design and the site disagree.
- **Fix:** change the documents, not the site. Reword them to "sets no cookies of its own; only the host's `__test` security cookie", then re-run T-11.
- **Verify:** reread AC-11 against the privacy text in all three languages.

**R-02: old cached copies of the page don't update (medium)**
- **Where:** `src/.htaccess:16-30`, together with the `?v=` asset URLs.
- **Problem:** the new `no-cache` header only reaches browsers that ask the server again. A browser that cached `/` before 86309bf keeps the old HTML and the old `i18n.js`, which has no recovery, for up to 30 days. This is T-18.
- **Why it matters:** on those browsers, the language switch shows the error notice whenever InfinityFree's check fires.
- **Fix:** no code fix exists. Hard-reload (Ctrl+F5) every device you used before 86309bf. Also add a step to the deploy checklist: after an upload, open `/` without a query string and check that the assets in the page source have the new `?v=`.
- **Verify:** in DevTools → Network, reload `/` and check that the document isn't "(disk cache)" and the scripts have `?v=2026-12-06.1`.

**R-03: a long message can make a mailto: link too long (medium, not sure)**
- **Where:** `src/index.html:388` (`maxlength="1000"`) and `src/assets/js/main.js:157-167`.
- **Problem:** each Cyrillic or Kazakh letter becomes 6 characters after encoding. A 1000-letter message gives a `mailto:` link of about 6,000 characters. Some email handlers on Windows and Android cut long links (often near 2,000 characters) or don't open at all. I couldn't test real email apps.
- **Why it matters:** the visitor clicks Send and gets nothing or half a message. The confirmation notice ("If nothing happens…") is the only fallback.
- **Fix:** lower `maxlength` to about 300. Or check `href.length` before opening and show a notice in the current language to write to the address directly.
- **Verify:** paste 1000 Russian letters, press Send on Windows and on your phone, and check the message arrives whole. You can do this during the manual rows T-26 and T-27.

**R-04: any broken dictionary is treated as InfinityFree's check (low)**
- **Where:** `src/assets/js/i18n.js:91-101`.
- **Problem:** every `JSON.parse` error is marked as InfinityFree's check page. A typo in `kk.json` would trigger a pointless reload and a misleading console message.
- **Why it matters:** it hides real dictionary errors while you edit the language files.
- **Fix:** set `notJson` only when the response is `text/html` (`response.headers.get('content-type')`) or the text contains `/aes.js`. Otherwise throw a plain parse error.
- **Verify:** locally, remove a comma in a copy of `kk.json` and click KK. Today the address gains `?i18n-retry=1`; after the fix it shouldn't.

**R-05: `window.siteI18n` and `t()` are never used (low)**
- **Where:** `src/assets/js/i18n.js:230-251`.
- **Problem:** the comment says "Small API for main.js", but nothing in `main.js` or anywhere else calls it. The form subject is translated through the `data-subject` attribute instead.
- **Why it matters:** dead code and a comment that no longer matches the code.
- **Fix:** remove `t()` and the global object, or keep them and correct the comment.
- **Verify:** `grep -rn siteI18n src` should find it only in `i18n.js`.

**R-06: the contact address is written in 6 places (low)**
- **Where:** `src/index.html:348`, `:364` and `:397`, plus `form.opened` in each of the three JSON files (line 109).
- **Problem:** changing the address means 6 edits, and one is easy to miss. The header is also copied between `index.html` and `404.html`.
- **Why it matters:** maintainability.
- **Fix:** take the address out of the `form.opened` translations and put it into a separate span from `data-mailto` with `textContent`. Then it lives in `index.html` only (lines 348 and 364).
- **Verify:** `grep -rn "kbtu.kz" src` should show fewer places.

**R-07: no basic security headers (low, not sure)**
- **Where:** `src/.htaccess`.
- **Problem:** there's no `X-Content-Type-Options`, `Referrer-Policy` or protection against the site being framed. NFR-05 doesn't require them.
- **Why it matters:** they're cheap protection against content-type sniffing, leaking full URLs to other sites, and clickjacking.
- **Fix:** add `Header set X-Content-Type-Options "nosniff"`, `Referrer-Policy "strict-origin-when-cross-origin"` and `X-Frame-Options "DENY"`. Avoid a full Content-Security-Policy: I'm not sure whether InfinityFree's check page (inline script plus `/aes.js`) would pass through it.
- **Verify:** after uploading, check the response headers in DevTools. Then repeat T-17: delete `__test`, click KK, and check the page still recovers.

**R-08: the fade-in may affect keyboard users (low, not sure)**
- **Where:** `src/assets/css/style.css:1016-1023` and `src/assets/js/main.js:207-233`.
- **Problem:** sections are invisible until they scroll into view. A keyboard user who tabs into a section that hasn't appeared yet may see the focus ring fade in for 600 ms. My T6 browser asked for reduced motion, so this path was never tested.
- **Why it matters:** WCAG 2.4.7 needs the focus to be visible, and the risk is small.
- **Fix:** add `.reveal .section:focus-within { opacity: 1; transform: none; }`.
- **Verify:** with reduced motion off, reload at the top of the page and Tab into the projects section. The ring should show at once.

## Checked and fine
- **The mailto: link:** the subject and body use `encodeURIComponent`, so a `&`, `?`, `=` or line break can't add extra fields like `cc=` (T-09 confirmed this). The address is fixed in the HTML.
- **Text and validation:** no `innerHTML` anywhere. The email check is sensible, and errors use `aria-invalid` and `aria-describedby`, then focus the first wrong field.
- **External links and HTTPS:**
  - All 10 external links have `target="_blank"`, `rel="noopener noreferrer"` and a hidden "(opens in a new tab)" hint.
  - Everything loads over HTTPS.
  - No secrets in the files or the history.
- **Language files:** beyond the 115-key parity, every `data-i18n` and `data-i18n-attr` key in both HTML pages exists in all three files. There are no unused or empty keys, and no Kazakh or Russian value is a copy of the English one.
- **InfinityFree recovery:** one reload, the address is the loop guard, nothing extra is stored. It worked in T-17.
- **Accessibility basics:** landmarks, skip link, `:focus-visible` rings, labels, the `role="status"` notices, contrast (lowest 5.32:1), and the language buttons with `aria-pressed`.
- **Asset version:** it's in 6 places, but the bump command in `AGENTS.md` rewrites them all and prints them, so this is acceptable.

**Me, second message with my decisions (2026-12-06 16:49:23 UTC):**

````text
My decisions on your review. I checked each finding myself.

Accepted, apply as you suggested:
- R-03: lower the message maxlength to 300 characters.
- R-04: set notJson only when the response is text/html or the body contains /aes.js; otherwise report a normal parse error without reloading.
- R-05: remove window.siteI18n and t(), and fix the comment.
- R-07: add X-Content-Type-Options "nosniff", Referrer-Policy "strict-origin-when-cross-origin" and X-Frame-Options "DENY" to .htaccess, inside IfModule mod_headers. No CSP.
- R-08: add the :focus-within rule, so focused content in a section that has not appeared yet is shown at once.

Corrected:
- R-02: no code change, but the instruction is wrong: a hard reload is not needed. A normal reload (F5) is enough, because the server now answers with no-cache (verified in T-29, docs/evidence/test-run.md#t-29). Add a post-upload check to README.md (Deploy) and AGENTS.md: open / without a query string, reload once and check that the page source shows the new ?v=.

Rejected:
- R-06: keep the address inside the translated sentences. In Kazakh the address takes a case ending ("...student@example.com мекенжайына жазыңыз"), so splitting it into a separate span would make the Kazakh and Russian sentences unnatural. The address rarely changes, and grep finds every copy.

R-01 is accepted as well, but I fix the documents myself; do not edit docs/.

Also fix defect D-06, found by my tester: in the Kazakh and Russian versions write the name in Cyrillic, «Бекжан М.»; keep "Bekzhan M" in English. This covers the visible name, the title and the meta description.

Bump the asset version to 2026-12-06.2 with the command in AGENTS.md. Test locally, including the T-17 recovery and the form. Then list the changed files. Do not commit.
````

- Tool call (16:49): `ccd_turn.update_plan`
- Tool call (16:49): `Bash`: Find name occurrences, the Deploy docs and the user's T-29 note
- Tool call (16:49): `Bash`: Show README headings and deploy lines, and the AGENTS commands table
- Tool call (16:49): `Read`: README.md
- Tool call (16:49): `Read`: AGENTS.md

**Agent (16:49 UTC):**

Now the code edits: R-04 and R-05 in `i18n.js`.

- Tool call (16:49): `ccd_turn.update_plan`
- Tool call (16:49): `Edit`: src\assets\js\i18n.js
- Tool call (16:49): `Edit`: src\assets\js\i18n.js

**Agent (16:49 UTC):**

Next: R-03 (maxlength), R-07 (headers) and R-08 (`:focus-within`).

- Tool call (16:49): `Bash`: Show the reveal CSS and search for references to the removed API and maxlength
- Tool call (16:49): `Edit`: src\assets\css\style.css
- Tool call (16:50): `Edit`: src\index.html
- Tool call (16:50): `Edit`: src\.htaccess

**Agent (16:50 UTC):**

Next is D-06. I'll write the name as a translated key and update the Kazakh and Russian strings that contain it.

- Tool call (16:50): `ccd_turn.update_plan`
- Tool call (16:50): `Bash`: Add the site.name key and the Cyrillic name to the KK and RU strings and the HTML

**Agent (16:50 UTC):**

Next: the post-upload check in README and AGENTS.

- Tool call (16:50): `ccd_turn.update_plan`
- Tool call (16:50): `Edit`: README.md
- Tool call (16:50): `Edit`: AGENTS.md

**Agent (16:50 UTC):**

Next: bump the version with the command from AGENTS.md.

- Tool call (16:50): `ccd_turn.update_plan`
- Tool call (16:50): `Bash`: Bump the asset version and check language key parity
- Tool call (16:50): `ccd_turn.update_plan`
- Tool call (16:50): `Write`: [local path]\fake_infinityfree.py
- Tool call (16:51): `Bash`: Start the local test server that imitates InfinityFree
- Tool call (16:51): `Bash`: Check that the test server answers as intended

**Agent (16:51 UTC):**

The test server works. Next I'll open it in the browser: the first visit goes through the imitated check, then I'll test D-06 in all three languages.

- Tool call (16:51): `Claude_Browser.navigate`: http://127.0.0.1:8765/?t=l1
- Tool call (16:51): `Claude_Browser.javascript_tool`: javascript_exec

**Agent (16:51 UTC):**

D-06 works in all three languages. Next is the T-17 recovery: delete the cookie, then click KK.

- Tool call (16:51): `Claude_Browser.javascript_tool`: javascript_exec
- Tool call (16:51): `Claude_Browser.javascript_tool`: javascript_exec
- Tool call (16:51): `Claude_Browser.read_console_messages`: i18n

**Agent (16:51 UTC):**

KK was already cached in memory from the earlier switch, so nothing was fetched. I'll repeat on a fresh page with a language that hasn't loaded yet.

- Tool call (16:51): `Claude_Browser.navigate`: http://127.0.0.1:8765/?t=l2
- Tool call (16:51): `Claude_Browser.javascript_tool`: javascript_exec

**Agent (16:51 UTC):**

The first load went through the imitated check (`?i=1`) and the address was cleaned. Now the result of the RU click:

- Tool call (16:51): `Claude_Browser.javascript_tool`: javascript_exec
- Tool call (16:51): `Bash`: Show the latest test server requests

**Agent (16:51 UTC):**

Recovery works: one reload, `ru` loaded, the address was cleaned and no notice appeared. Next is the loop guard.

- Tool call (16:51): `Claude_Browser.javascript_tool`: javascript_exec
- Tool call (16:51): `Claude_Browser.read_console_messages`: i18n

**Agent (16:51 UTC):**

Loop guard OK. Next is R-04: the server serves a broken `kk.json` as `application/json`.

- Tool call (16:51): `Claude_Browser.navigate`: http://127.0.0.1:8765/?t=l4
- Tool call (16:51): `Claude_Browser.javascript_tool`: javascript_exec
- Tool call (16:51): `Claude_Browser.read_console_messages`: kk

**Agent (16:51 UTC):**

R-04 works: there's no reload, the error names the real JSON problem, the notice shows and the page stays in Russian. Next: the form with the new limit, and the length of the mailto link.

- Tool call (16:51): `Claude_Browser.javascript_tool`: javascript_exec
- Tool call (16:52): `Claude_Browser.javascript_tool`: javascript_exec

**Agent (16:52 UTC):**

The "before" reading caught the start of the 600 ms transition, so it doesn't prove anything. I'll repeat it and wait for the transition to finish first.

- Tool call (16:52): `Claude_Browser.javascript_tool`: javascript_exec

**Agent (16:52 UTC):**

The "before" reading is still 1. The pane is probably hidden, so the transition never advances. I'll switch transitions off for this measurement and only check the opacity change.

- Tool call (16:52): `Claude_Browser.javascript_tool`: javascript_exec

**Agent (16:52 UTC):**

R-08 works: a hidden section shows the moment a link inside it gets focus. Last check: the 404 page with the new name.

- Tool call (16:52): `Claude_Browser.navigate`: http://127.0.0.1:8765/deep/missing?t=l5
- Tool call (16:52): `Claude_Browser.javascript_tool`: javascript_exec

**Agent (16:52 UTC):**

Last layout check: the Cyrillic name is a little longer, so I'll run the 375 px sweep on the home page again.

- Tool call (16:52): `Claude_Browser.resize_window`
- Tool call (16:52): `Claude_Browser.navigate`: http://127.0.0.1:8765/?t=l6
- Tool call (16:52): `Claude_Browser.javascript_tool`: javascript_exec
- Tool call (16:52): `Claude_Browser.resize_window`
- Tool call (16:52): `Claude_Browser.javascript_tool`: javascript_exec

**Agent (16:52 UTC):**

Layout matches T6, with the same header heights. Next I'll stop the test server, reset the viewport and run the repository checks.

- Tool call (16:52): `Claude_Browser.resize_window`
- Tool call (16:52): `ToolSearch`: select:TaskStop
- Tool call (16:52): `TaskStop`
- Tool call (16:52): `Bash`: Run the repository checks and list changed files
- Tool call (16:52): `ccd_turn.wrap_up`

**Agent (16:53 UTC):**

All the accepted findings and D-06 are done, and the local tests passed, but one thing still needs your call. A 300-letter Kazakh message still makes a mailto link of 2,052 characters, which is just over the roughly 2,000-character limit I mentioned in R-03. If you want it safely under, the limit would need to be about 250; I left it at 300 as you decided. Nothing is committed.

## Changed files
| File | Change |
| --- | --- |
| `src/assets/js/i18n.js` | **R-04:** the recovery reload now happens only when the response is `text/html` or contains `/aes.js`. A broken JSON file gives a normal error ("kk.json is not valid JSON: …") with no reload. **R-05:** `t()` and `window.siteI18n` are removed, along with the wrong "API for main.js" comment. |
| `src/index.html` | **R-03:** `maxlength="300"` on the message. **D-06:** the name in the header, the heading and the footer now uses the new key `site.name`. Version `?v=2026-12-06.2`. |
| `src/404.html` | **D-06:** the name in the header and footer uses `site.name`. Version `?v=2026-12-06.2`. |
| `src/assets/i18n/kk.json`, `ru.json` | **D-06:** «Бекжан М.» in `site.name`, the page title, the meta description, the home-link labels, and the 404 page's title and description. |
| `src/assets/i18n/en.json` | New key `site.name`: "Bekzhan M". All three files now have the same 116 keys. |
| `src/assets/css/style.css` | **R-08:** the `:focus-within` rule, inside the existing motion media query. |
| `src/.htaccess` | **R-07:** the `nosniff`, `Referrer-Policy` and `X-Frame-Options DENY` headers in a separate `IfModule mod_headers` block, with comments. No CSP. |
| `README.md`, `AGENTS.md` | **R-02:** the post-upload check: open `/` without a query string, reload once (F5), and check that the page source shows the new `?v=`. |

## Local tests
I used a small test server outside the repository that imitates InfinityFree's check page and can also serve a broken `kk.json`.

- **D-06:**
  - In KK and RU, the name shows as «Бекжан М.» in the header, the heading, the footer, the page title, the meta description and the screen-reader label of the home link, on both pages.
  - English still shows "Bekzhan M".
  - The layout at 375 and 768 px is the same as in T6.
- **T-17 recovery:**
  - The first visit went through the imitated check and the address was cleaned.
  - After I deleted the cookie and clicked RU, the page reloaded once, loaded Russian, cleaned the address and showed no notice.
  - The loop guard worked: with `i18n-retry=1` already in the address there was no reload, only the notice.
- **R-04:** a broken `kk.json` gave a plain parse error, no reload, and the notice.
- **Form:**
  - Empty and invalid input showed errors in all three languages and created no mailto link.
  - Valid input built the mailto link, and only `lang` was stored.
  - The 2,052-character result for 300 Kazakh letters is described at the top.
- **R-08:** this browser asks for reduced motion, so I copied the fade rules from the stylesheet into the page. A hidden section went from opacity 0 to 1 the moment a link inside it got focus.
- **Repository checks:** no `innerHTML`, JSON is valid, `i18n.js` has no syntax errors, the private-data grep finds nothing in `src`, and the only `http://` is still the SVG namespace.

## Still to do
- **R-07 needs a live check:** the new headers only take effect on Apache, so check them in DevTools after you upload. Then repeat T-17 on the live site, to confirm the headers don't disturb InfinityFree's check page.
- **Russian 404 description:** I worded it as «Бекжан М., личный сайт: такой страницы здесь нет.». A sentence like «на личном сайте Бекжан М.» would need the case ending «Бекжана», which differs from the form you asked for. Change it if you prefer the case form.
- **Your docs:** if `docs/02_content_privacy.md` lists the display name only as "Bekzhan M", add the Cyrillic form when you update the documents for R-01.

## Output used

- All 8 findings, as the review table in `docs/05_ai_review.md`.
- The code changes for R-03, R-04, R-05, R-07, R-08 and D-06, and the post-upload check for R-02. Committed as `7d24e89` in the original repository.

## Problems found

1. **R-02 was overstated.** The agent asked for a hard reload on every device. T-29 had already shown that one normal reload is enough.
2. **R-06 did not fit the languages.** Taking the address out of the sentence would make the Kazakh and Russian texts unnatural.
3. **The new limit is slightly too high.** A message of 300 Kazakh letters still gives a `mailto:` link of 2,052 characters, just over the limit of about 2,000 named in R-03. The agent reported this; the limit stayed at 300.
4. **Local tests could not cover R-07.** The headers only work on the real Apache server.

## Changes made

- R-01: `docs/01_requirements.md`, `docs/03_design.md` and `docs/requirements.csv` were reworded outside this session.
- R-02 to R-05, R-07, R-08 and D-06: applied by the agent. R-06: no change.
- The asset version was raised to `2026-12-06.2`, and the site was uploaded again.

## Verification sources

- The agent's local tests, listed in its last message above.
- The Cyrillic name (D-06) on the live site, checked after the upload.
- Live check on 26 December 2026: the site sends `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` and `X-Frame-Options: DENY`, and the message field has `maxlength="300"`. T-17 was repeated with the headers in place: after the `__test` cookie was deleted, a click on RU caused one reload and Russian loaded.
