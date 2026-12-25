# Deployment and launch

## Hosting platforms (all must use HTTPS)

| Platform | Used for | URL | HTTPS |
| --- | --- | --- | --- |
| InfinityFree (free plan) | Hosting the website from `htdocs` | https://bekzhanm.freedev.app | Yes. The free subdomain gets SSL automatically ("Subdomains have SSL automatically enabled" in the InfinityFree SSL/TLS manager). `.app` domains are on the browsers' HSTS preload list, so browsers always use HTTPS. |
| GitHub | Public repository and release tag | https://github.com/Belk-3/tsis01-[student-id] | Yes |

Claude Code (the AI coding tool) ran locally in the Claude desktop app and has no public URL. Nothing was bought: no hosting, domain or AI subscription.

## Public URL

https://bekzhanm.freedev.app

## Release tag

`v1.0`. The full 40-character SHA of `v1.0` is given in the submission form. A file inside the tagged commit cannot contain that commit's own SHA, so it is not repeated here.

## Launch date

6 December 2026. The site was uploaded several times that day. Each time I uploaded the contents of `src/`, including `.htaccess`, to `htdocs` with the InfinityFree File Manager.

| Upload | Commit | What changed |
| --- | --- | --- |
| 1 | `d4c7317` | First public version (iterations 1 and 2) |
| 2 | `f713dcf` | Fixes D-01 to D-03 and D-05 (see `04_testing.md`) |
| 3 | `86309bf` | Fix D-04: versioned asset URLs and HTML revalidation |
| 4 | `v1.0` | Final release after the agentic review |

## Screenshots

All screenshots show the live site at https://bekzhanm.freedev.app.

| File | What it shows |
| --- | --- |
| `evidence/desktop/firefox-subjects-kk.png`, `-ru.png`, `-en.png` | Desktop, Firefox: the Subjects section in Kazakh, Russian and English |
| `evidence/desktop/firefox-form-errors-en.png` | Desktop: contact form errors after an empty submit |
| `evidence/desktop/firefox-404.png` | Desktop: the custom 404 page at a missing URL |
| `evidence/desktop/firefox-zoomed-en.png` | Desktop: the page zoomed in |
| `evidence/phone/phone-telegram-*.png` | iPhone 13 Pro, Telegram in-app browser: three languages and the open menu |
| `evidence/phone/phone-safari-*.png` | iPhone 13 Pro, Safari: three languages, the open menu in Kazakh and English, the privacy section |

The desktop screenshots were cropped to remove the browser's tabs and bookmarks bar.

## Checks on hosted site

Detailed results are in [`tests.csv`](tests.csv) and [`evidence/test-run.md`](evidence/test-run.md). Summary of the checks on the deployed site:

| Check | Tests | Result |
| --- | --- | --- |
| Opens over HTTPS; no `http://` resources; all external links reachable | T-14, T-19 | PASS |
| UTF-8; Kazakh letters render correctly | T-20 | PASS |
| `<title>`, meta description, viewport, favicon | T-21 | PASS |
| `data-testid` and `data-section` markers on the home page and the 404 page | T-22 | PASS |
| KK, RU, EN switching, `<html lang>`, saved language | T-01 to T-03 | PASS |
| Mobile menu; no horizontal scroll at 375, 768 and 1280 px | T-07, T-13 | PASS |
| Contact form errors and the `mailto:` link | T-08, T-09 | PASS |
| 404 page for missing URLs | T-16 | PASS |
| Recovery when InfinityFree's security check interrupts a dictionary request | T-17 | PASS |
| A browser that cached the page before `86309bf` | T-18, T-29 | FAIL, then PASS after one normal reload |
| Firefox on desktop | T-26 | PASS |
| iPhone 13 Pro, Telegram browser and Safari | T-27 | PASS |

## Hosting limitations

- **Security check.** InfinityFree runs a JavaScript check on the free plan. It sets a technical cookie `__test` and adds `?i=1` to the address on the first visit. Clients without JavaScript (for example `curl` or simple crawlers) see only the check page. When the cookie goes stale, a dictionary request can get the check page instead of JSON; the site then reloads once (D-01).
- **Caching.** `.html`, `.css` and `.js` are cached for 30 days by default. The site works around this with versioned asset URLs and `Cache-Control: no-cache` for HTML. A browser that cached the page before the fix needs one reload (D-04).
- **HTTP redirect.** The HTTP-to-HTTPS rule in `.htaccess` could not be observed directly. Browsers upgrade `.app` addresses to HTTPS before sending a request, and `curl` gets an empty reply from InfinityFree on plain HTTP.
- **No email sending.** The contact form opens the visitor's own email app (`mailto:`). The site cannot confirm that a message was sent.
- **Free plan.** No uptime guarantee, and resources are limited. Files are uploaded by hand through the File Manager, so there is no automatic deployment from Git.
- **Backup.** The source of truth is the GitHub repository; the hosted files can be restored from tag `v1.0` at any time.
