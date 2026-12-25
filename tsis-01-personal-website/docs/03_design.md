# Design

## Sitemap and wireframes

- Sitemap: [`diagrams/sitemap.mmd`](diagrams/sitemap.mmd) (Mermaid). The site has one main page with eight sections and a 404 page. Both pages share the same header with the KK / RU / EN buttons.
- Wireframes: [`diagrams/wireframes.md`](diagrams/wireframes.md). It shows the desktop layout (1280 px), the mobile layout (375 px) and the open mobile menu.

## UML diagrams

All diagrams are editable text sources.

| Diagram | File | What it shows |
| --- | --- | --- |
| Use-case | [`diagrams/usecase.puml`](diagrams/usecase.puml) (PlantUML) | Visitor roles (teacher, recruiter) and what they can do on the site |
| Sequence | [`diagrams/sequence-language-switch.mmd`](diagrams/sequence-language-switch.mmd) (Mermaid) | Language switching, including the error path when a dictionary cannot be loaded |
| Component | [`diagrams/components.puml`](diagrams/components.puml) (PlantUML) | Files of the site, what runs in the browser and what is served by InfinityFree |

## Architecture and page structure

The site is static: HTML, CSS, JavaScript and JSON files served by InfinityFree over HTTPS. There is no server-side code and no build step, so `src/` is uploaded to `htdocs` exactly as it is in the repository.

```
src/
  index.html            main page: header, 8 sections, footer
  404.html              custom "page not found" page
  .htaccess             HTTPS redirect and 404 page
  assets/
    css/style.css       all styles; mobile-first, CSS custom properties
    js/i18n.js          language switching
    js/main.js          mobile menu, contact form, animations
    i18n/kk.json        Kazakh texts
    i18n/ru.json        Russian texts
    i18n/en.json        English texts
    img/favicon.svg     monogram icon
```

`index.html` uses semantic elements: `header`, `nav`, `main`, `section`, `footer`. Each content block has its `data-section` marker (`intro`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, `privacy`) and an `id` used by the navigation.

## Navigation

- **Sticky header:** a monogram link to the top, links to every section and the three language buttons. Any section is one click away (NFR-02).
- **Header layout:** the header has two rows from 768 px up (brand and language buttons, then section links). The desktop wireframe shows one row. This was changed in iteration 2 so that the keyboard tab order matches the visual order (see `ai/exchange-03.md`).
- **Narrow screens (below 768 px):** the section links collapse behind a menu button (`data-testid="menu"`, `aria-expanded`). The language buttons stay outside the menu, so they are always visible.
- **Menu behaviour:** choosing a link closes the menu. The Escape key closes it too.
- **Skip link:** "Skip to content" comes first in the tab order (NFR-03).
- **404 page:** links back to the main page.

## Language switching

1. **Markup.** Every translatable element has a `data-i18n="key"` attribute, and attributes have `data-i18n-attr` (for example `aria-label`, `placeholder`). The language buttons are `<button data-testid="lang-kk|lang-ru|lang-en" aria-pressed>`.
2. **Loading.** `i18n.js` loads `assets/i18n/<lang>.json` with `fetch` and keeps loaded dictionaries in memory, so switching back is instant.
3. **Applying.** It replaces the text of every `data-i18n` element, sets `<html lang>` to `kk`, `ru` or `en`, and updates `<title>` and `<meta name="description">`. The active button gets `aria-pressed="true"`.
4. **Choosing the starting language.** The order is: the `?lang=` URL parameter, then the saved choice in `localStorage`, then the browser language (`kk` or `ru`), and English otherwise.
5. **Fallback.** `index.html` contains the English texts, so the page is readable even if JavaScript or a JSON file fails. If a dictionary cannot be loaded, the current texts stay and a short notice appears (see the sequence diagram).
6. **Consistency.** All three JSON files have the same keys. A key missing in one language is a defect.

## Storage

The only stored item is the chosen language: `localStorage` key `lang`, value `kk`, `ru` or `en`. Nothing else is stored: the site sets no cookies of its own, uses no analytics and has no server-side storage. The only cookie is `__test`, set by InfinityFree's security check (see `06_deployment.md`, Hosting limitations). The contact form does not send data to the server. It builds a `mailto:` link that the visitor's own email app opens. The privacy section explains this (AC-11).

## Design decisions and trade-offs

| ID | Decision | Alternatives | Why | Trade-off |
| --- | --- | --- | --- | --- |
| D-01 | One main page with sections | A separate HTML page per section | Every section is one click away; one language state; simple for the automated checks; less duplicated markup | Only one page title for all sections; a very long page on mobile, handled with the sticky header and menu |
| D-02 | Texts in one JSON file per language, loaded with `fetch` | Texts written directly in HTML for each language (three copies of the site); one JS file with all languages | Content is separate from presentation (NFR-07); translators edit only JSON; the files are easy to compare by key | Needs an HTTP server (does not work from `file://`), so local testing uses `python -m http.server`; a failed request needs a fallback, so English text stays in the HTML |
| D-03 | Contact form opens a `mailto:` link | PHP `mail()` on InfinityFree; a third-party form service | Free InfinityFree hosting does not offer reliable outgoing mail; no personal data is stored on a server or sent to a third party | The visitor needs an email app; the site cannot confirm that the message was sent |
| D-04 | Plain CSS with custom properties, no framework | Bootstrap, Tailwind CSS | Small page weight (NFR-06); no third-party code to license or update; the design is my own and not a framework theme | More CSS written by hand (by the AI assistant, then reviewed) |
| D-05 | Text monogram instead of a photo | A personal photo | No photo means no private-photo or consent risks (NFR-04) | The page feels less personal |

## Reused components

No third-party libraries, frameworks or fonts are planned. The site uses the system font stack, which supports Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і). Any icon or code reused during implementation is added to [`../LICENSES.md`](../LICENSES.md) with its source, owner and license before it is committed.
