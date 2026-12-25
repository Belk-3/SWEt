# Reflection (400-600 words)

## From first prompt to launch

My first prompt was vague. I asked the agent, in Russian, to "look through the folder, make a plan and tell me where to start". It worked only because the assignment PDFs were in that folder, and the agent found the context itself. That taught me the main lesson of this project. An AI agent is only as good as the context it gets. So before any code was generated, I wrote the requirements, the content and privacy inventory, the design and an `AGENTS.md` file. The real initial prompt (`docs/evidence/initial-prompt.md`) then pointed to these files and gave the constraints: no frameworks, no external requests, no invented facts.

The first version was ready in about 40 minutes. When I checked it, I didn't find any made-up skills or awards. But some details were missing, and two facts were wrong, and those mistakes came from my own inventory, not from the AI. I wrote that my school was in Almaty, but actually it's in Taldykorgan. I also wrote that I want a DevOps internship right now, but my real next step is networking or system administration. The AI just used exactly what I gave it. So I understood that I'm the one responsible for every claim on the site.

The biggest change came after deployment. Locally every test passed. On InfinityFree, Kazakh and Russian suddenly stopped loading. The host's anti-bot check returned an HTML page instead of my JSON files when its cookie was stale. After the next upload, my browser kept showing the old version, because the host caches HTML, CSS and JS for 30 days. Neither problem could be found on localhost. Both were fixed with the agent in separate debugging and refactoring exchanges: a single reload that lets the security check pass, versioned asset URLs and HTML revalidation.

## What I verified

- **Automated tests.** I ran 29 tests in total. Every acceptance criterion is covered in `tests.csv`, and the raw outputs are in `docs/evidence/test-run.md`. 27 passed. Two failed and are recorded honestly: one was an outdated acceptance criterion, and the other was a cached old page that needed one reload. Both were re-tested.
- **Browsers and devices.** I checked the site myself in Firefox on desktop and on my iPhone 13 Pro, in the Telegram browser and in Safari.
- **Another person.** A classmate tested the deployed site. They found no blocking problems, but noticed that my name is not written in Cyrillic in the Kazakh and Russian versions. They also asked whether the Telegram link is safe to publish.
- **Translations.** I read the texts in all three languages myself.
- **Repository.** I searched the repository for private data before the release.

## Remaining limitations

- **The host's security check.** It still affects the site: the first visit adds `?i=1` to the address, and a stale cookie can cause one extra reload.
- **Contact form.** It depends on the visitor's email app and cannot confirm that a message was sent.
- **HTTP redirect.** The HTTP-to-HTTPS rule could not be observed directly, because browsers force HTTPS for `.app` domains.
- **Not tested.** Lighthouse was not run, and the scroll animation was only checked in reduced-motion mode.

## Next improvement

I would move the three dictionaries into one versioned JavaScript file loaded with the page. The language switch would then need no network request at all, and the security-check problem would disappear. I would also add a small Playwright test suite that runs against the deployed URL after every upload. Most of my real defects appeared only on the hosted site, so the deployed site is where testing needs to happen.
