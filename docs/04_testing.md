# Testing, security and quality

**Status (6 Dec 2026, 23:40 Asia/Almaty):** the test plan is in `tests.csv` (14 tests covering AC-01…AC-07). The `actual`, `result`, `date`, `evidence` and `fix` columns are intentionally empty — they are to be filled after execution. No result is claimed before it has been observed.

## Automated checks
Planned: HTML validation (W3C validator), Lighthouse (performance, accessibility, best practices), a check that every `img` has `alt`, and that `lang-kk/ru/en` buttons and `data-section` attributes exist. These have not been run and recorded yet.

## Manual user testing
Planned: one other person tests the site on a phone and a laptop using T-01…T-10 and writes down problems. **Not yet done** at the time of writing.

## Defects and corrections
No defects recorded yet, because the test execution has not been completed. Defects found during execution will be logged in the `fix` column of `tests.csv`.

## HTTPS, input validation, secrets, authentication, failure handling, backup
- **HTTPS:** GitHub Pages serves the site over HTTPS; InfinityFree must be configured with its free SSL certificate (pending).
- **Input validation:** the site has no forms or user input, so there is nothing to validate server-side.
- **Secrets:** no API keys, tokens or passwords in the repository.
- **Authentication:** none — the site is fully public and read-only.
- **Failure handling:** if JavaScript fails, the default English HTML text still displays; music is optional and off by default; invalid localStorage values fall back to English.
- **Backup:** the full source is in the public Git repository; any host can be redeployed from the `v1.0` tag.
