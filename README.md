# TSIS #01 personal website

## Student
Nurbek Lashbayev, 24B031863, KBTU Information Systems (3rd year). Group: Thu, 14 - 17.

## Links
- Live site (GitHub Pages): https://volor-hue.github.io/tsis01-24B031863/
- Repository: https://github.com/volor-hue/tsis01-24B031863
- Release tag: v1.1

## Scope
A static, trilingual (Kazakh / Russian / English) one-page personal website in a calm, hand-painted-anime-inspired style (original CSS/SVG art: sky gradient, drifting clouds, green hills). Sections: intro, plans, education, subjects/skills, hobbies (activities), projects, contact, privacy. Optional calm ambient music generated in the browser with the Web Audio API (off by default). No login, no backend, no cookies or trackers; only the chosen language is saved in localStorage.

## How to run
Open `src/index.html` in a browser, or serve it: `cd src && python3 -m http.server 8000` and open http://localhost:8000. Deployment: the contents of `src/` are pushed to the `gh-pages` branch (GitHub Pages, legacy branch mode, no Actions).

## Repository map
- `src/` – website (index.html, style.css, i18n.js, app.js)
- `docs/` – requirements, content/privacy, design, testing, AI review, deployment, reflection, checkpoints, diagrams, evidence
- `ai/` – AI exchange logs 01–06
- `submission/` – submission helper files
- `submission.json` – machine-readable submission metadata

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.
