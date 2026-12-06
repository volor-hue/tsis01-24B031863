# Requirements baseline

Student: Nurbek Lashbayev (24B031863), KBTU, 3rd-year Information Systems, group "Thu, 14 - 17".
Product: static personal website (HTML/CSS/JS, no backend, no authentication) in an original Miyazaki/lofi-anime inspired style, in Kazakh, Russian and English.

## Target audience
- Internship recruiters and DevOps team leads (summer DevOps internship search).
- KBTU teachers and classmates evaluating TSIS #01.
- Potential collaborators who want to see GitHub/GitLab projects.

## User goals
- Quickly understand who Nurbek is: 3rd-year IS student at KBTU, interested in DevOps and Linux server administration.
- See education (KBTU; Lyceum No. 20, Taldykorgan; School No. 1 named after Abai, Taldykorgan, grades 1–4), current EPAM "Software development with GenAI" course, work as a manager at Education Guide.
- See skills, hobbies (football, table tennis, hiking in the mountains, learning German), favourite books and films.
- Browse projects from GitHub and GitLab with short descriptions and links.
- Find a contact method (personal and university e-mail, GitHub, GitLab).
- Read the site in the preferred language (KK/RU/EN).

## Scope
- One static page with sections Home, Education, Skills, Hobbies, Projects, Contact and a privacy note.
- Language switch (buttons `data-testid` lang-kk / lang-ru / lang-en), `html lang` update, choice saved in localStorage.
- Original CSS/SVG sky, clouds and hills; optional calm background music generated in the browser with the Web Audio API (off by default, user toggle).
- Own portrait photo on the Home section.
- Responsive layout (no horizontal scroll at 375 px).

## Constraints
- Free hosting only, HTTPS required (GitHub Pages now; InfinityFree planned).
- No backend, no database, no secrets, no personal data beyond what the owner approved.
- Built in a single session on 6 Dec 2026 under a hard deadline (23:59 Asia/Almaty).
- Only original or properly licensed assets; no copyrighted anime frames or music.

## Risks
| Risk | Impact | Mitigation |
|---|---|---|
| Deadline too close to finish all evidence | Missing artefacts | Prioritise working site + required files; state honestly what is pending |
| Copyright (Ghibli style, music) | Takedown / integrity issue | Only original CSS art and Web Audio music; reference images not published |
| Oversharing personal data | Privacy harm | Phone, address, grades, photos with other people omitted |
| Inaccurate translations (KK/RU) | Confusing content | Owner review of translations planned |
| Free-host downtime | Site unavailable | Two hosts planned (GitHub Pages + InfinityFree) |

## Exclusions
- No login, comments, contact form, analytics or cookies.
- No CMS or server-side code.
- No photos containing other people; no grades, phone number or home address.

## Backlog and iterations
**Iteration 1 – MVP (6 Dec 2026):** single-page site with all sections, three languages, language persistence, original visual style, music toggle, own photo, deployment to GitHub Pages over HTTPS.

**Iteration 2 – Quality and evidence:** documentation package (requirements, content/privacy, design, testing, deployment, reflection), execution of tests in `tests.csv`, InfinityFree deployment, manual test with another person, agentic AI review, translation review by the owner.
