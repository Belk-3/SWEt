# Agent instructions

Read this file, `docs/01_requirements.md`, `docs/requirements.csv`, `docs/02_content_privacy.md` and `docs/03_design.md` before changing code.

## Scope

A static personal website for Bekzhan M (KBTU student) in Kazakh, Russian and English, hosted on InfinityFree. All website files live in `src/` and are uploaded to `htdocs` unchanged. Out of scope: login, backend, database, PHP, cookies, analytics, photos, frameworks, build tools, npm packages.

## Commands

| Task | Command |
| --- | --- |
| Local preview | `python -m http.server 8000 --directory src`, then open http://localhost:8000 |
| Check that the language files have the same keys | `python -c "import json;k=[set(json.load(open(f'src/assets/i18n/{l}.json',encoding='utf-8'))) for l in ('kk','ru','en')];print('OK' if k[0]==k[1]==k[2] else k[0]^k[1]|k[0]^k[2])"` |
| Search for private data before a release | `git grep -n -i -E "\+7|@icloud|password|token|secret" -- src docs` |
| Bump the asset version before every upload (CSS and JS in `index.html` and `404.html` are loaded with `?v=<version>`; the host caches them for 30 days) | `python -c "import re,sys,pathlib;v=sys.argv[1].encode();ps=[pathlib.Path(p) for p in ('src/index.html','src/404.html')];[p.write_bytes(re.sub(rb'\?v=[\w.-]+',b'?v='+v,p.read_bytes())) for p in ps];print(sorted({m.decode() for p in ps for m in re.findall(rb'\?v=[\w.-]+',p.read_bytes())}))" 2026-12-06.2` with a new version, for example the date and a counter. It must print exactly one version |
| Deploy | Bump the asset version (row above), then upload the contents of `src/` to `htdocs` with the InfinityFree File Manager or FTP |
| Check after every upload | Open https://bekzhanm.freedev.app/ without a query string, reload once (F5; HTML is sent with `no-cache`, so a normal reload replaces an older cached copy), and check that the page source shows the new `?v=` on the CSS and JS links |

## Conventions

- **Structure.** File layout as in `docs/03_design.md`: `index.html`, `404.html`, `.htaccess`, `assets/css`, `assets/js`, `assets/i18n`, `assets/img`.
- **HTML.** Semantic HTML5 (`header`, `nav`, `main`, `section`, `footer`), `<meta charset="utf-8">`, viewport meta, meaningful `<title>`.
- **Markers required by the automated checks (do not rename):**
  - `data-testid="lang-kk"`, `"lang-ru"`, `"lang-en"` on the language buttons, on every page;
  - `data-testid="menu"` on the mobile menu button;
  - `data-section="intro|education|subjects|activities|projects|plans|contact|privacy"`;
  - switching language sets `<html lang>` to `kk`, `ru` or `en`.
- **Texts.** All visible text goes into `src/assets/i18n/{kk,ru,en}.json` under the same keys. In HTML, mark text with `data-i18n="key"` and attributes with `data-i18n-attr`. English text stays in the HTML as the fallback.
- **CSS.** Plain CSS, mobile-first, custom properties for colours and spacing. No horizontal scrolling at 375 px. Visible `:focus-visible` styles. Respect `prefers-reduced-motion`.
- **JavaScript.** Vanilla ES modules or plain scripts, no dependencies. Never insert translated or user text with `innerHTML`; use `textContent`.
- **Links and assets.** HTTPS only. External links use `target="_blank" rel="noopener noreferrer"`. Every image has `alt` (decorative ones `alt=""`).
- **Content.** Only facts from `docs/02_content_privacy.md`. Never invent skills, awards, grades or experience. No phone number, personal email, address, grades, documents or photos. Neutral tone, no exaggeration.
- **Licensing.** Any reused icon, font or snippet is added to `LICENSES.md` in the same commit.
- **Commits.** Small commits with meaningful messages, for example `Add language switcher with JSON dictionaries`.

## Acceptance criteria

The work is done when all of the following hold:

1. **Acceptance criteria pass.** Every AC-01 to AC-11 in `docs/requirements.csv` passes, and the result is recorded in `docs/tests.csv`.
2. **Languages are complete.** The three JSON files have the same keys and no untranslated text.
3. **Mobile layout works.** No horizontal scroll at 375 px, and the menu works on mobile.
4. **Accessible and safe to publish.**
   - every image has `alt`;
   - keyboard navigation works with a visible focus;
   - there are no `http://` assets and no broken links;
   - there is no private data or secret in the repository.
5. **The deployed site works.** https://bekzhanm.freedev.app opens in all three languages on desktop and mobile.

- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
