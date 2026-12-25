# Initial prompt (T4)

The exact first prompt used to generate the website, copied from the session transcript.

- **Tool:** Claude Code (Claude desktop app, Code tab)
- **Model:** claude-opus-5-5 (Claude Opus 5.5)
- **Sent:** 2026-12-06 12:29:19 UTC (6 December 2026)
- **Full exchange:** [`ai/exchange-02.md`](../../ai/exchange-02.md)
- **First usable output:** [`first-output/`](first-output/), the files exactly as generated (commit `3645a510cdf070f242353d299770229bff12d1c2`)

```text
I am building my personal website for the KBTU course CSCI2208, TSIS #01 "Vibe-Coded Personal Website".

Repository: the current folder ([local path])

Before writing any code, read:
- AGENTS.md: scope, commands, conventions and the markers required by the automated checks
- docs/01_requirements.md and docs/requirements.csv: requirements, user stories and acceptance criteria
- docs/02_content_privacy.md: the only facts allowed on the site, and what must never be published
- docs/03_design.md and docs/diagrams/: file layout, language switching, storage and wireframes

Task: generate the first version of the site in src/, iteration 1 backlog items B-01 to B-04:
1. index.html with all 8 data-section blocks, a sticky header, KK/RU/EN buttons with data-testid, and a mobile menu button with data-testid="menu"
2. assets/css/style.css: mobile-first, no horizontal scroll at 375 px, a simple original design of my own (not a framework theme)
3. assets/js/i18n.js: loads assets/i18n/{kk,ru,en}.json and updates the texts, <html lang>, <title>, the meta description and aria-pressed
4. assets/i18n/kk.json, ru.json, en.json with identical keys; texts only from docs/02_content_privacy.md; natural Kazakh and Russian, not word-for-word translation
5. assets/js/main.js: the mobile menu

Constraints: plain HTML/CSS/JS, no frameworks, no npm, no external requests, HTTPS-only links, textContent instead of innerHTML, no invented facts.
Do not commit; I commit myself. When you finish, list the files you created and anything you were unsure about.
```
