# AGENTS.md
- Project: static trilingual personal website in src/ (index.html, style.css, i18n.js, app.js). No build step.
- Keep required markers: data-testid lang-kk/lang-ru/lang-en and menu; data-section intro, education, subjects, activities, projects, plans, contact, privacy.
- Every visible text must exist in en, ru and kk in src/i18n.js.
- Never commit secrets, phone numbers, home address or grades. Use only https assets.
- Deploy: copy src/ to the gh-pages branch root. No GitHub Actions.
- Commit identity: Lashbayev Nurbek; no co-authors.
