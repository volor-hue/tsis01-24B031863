# Testing, security and quality

**Status (6 Dec 2026, 23:41 Asia/Almaty):** 14 tests are listed in `tests.csv`. Results are recorded only where they were actually observed in this session. Tests that were not run have empty or “not executed” / “not fully executed” fields.

## Automated checks (executed)
- Live site `https://volor-hue.github.io/tsis01-24B031863/` returned HTTP 200 over HTTPS and loaded in headless Chrome.
- Headless Chrome via the DevTools Protocol, viewports 1280×800 and 375×800:
  - `lang-kk`, `lang-ru` and `lang-en` are visible and set `document.documentElement.lang`, the page title and the greeting; the choice is stored in `localStorage` and survives a reload (checked by selecting RU and reloading).
  - Required `data-section` values are present: intro, plans, education, subjects, activities, projects, contact, privacy.
  - At 375 px, `scrollWidth` equals `innerWidth` (375); no horizontal overflow. The menu button and language buttons are usable.
- Project and profile links in the DOM were requested with `curl -L`; all returned HTTP 200.
- Source search: no passwords, tokens or API keys; no phone number, home address or academic marks.

## Checks not completed
- Music toggle was not listened to (T-09 not executed). A 10-second audio capture was not made (T-08 not fully executed).
- A mail client was not opened (T-07: mailto hrefs only).
- Keyboard Tab order and visible focus were not tested (T-11 not fully executed).
- Lighthouse was not run (T-14 not executed).
- HTML validation with the W3C validator was not run and recorded.
- Manual testing by another person on a phone and a laptop: **not yet done**.

## Defects and corrections
- The brief asked for a personal photo on the home section. The photo files were not available on the build machine, so the hero uses an original SVG illustration. Recorded as a known limitation; not treated as a failed language or layout test.

## HTTPS, input validation, secrets, authentication, failure handling, backup
- **HTTPS:** GitHub Pages serves the site over HTTPS (HTTP 200, page loaded in Chrome). A curl to the same host over HTTP returned 500; users should use the HTTPS URL. InfinityFree was not deployed.
- **Input validation:** the site has no forms or user input, so there is nothing to validate server-side.
- **Secrets:** no API keys, tokens or passwords in the repository.
- **Authentication:** none — the site is fully public and read-only.
- **Failure handling:** if JavaScript fails, the default English HTML text still displays; music is optional and off by default; invalid localStorage values fall back to English.
- **Backup:** the full source is in the public Git repository (tags v1.0 and v1.1); any host can be redeployed from a tag.
