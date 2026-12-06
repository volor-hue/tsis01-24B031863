# Design

## Sitemap and wireframes
Sitemap: `diagrams/sitemap.mmd` (single page with anchors #home, #education, #skills, #hobbies, #projects, #contact and a privacy note).
Wireframes for desktop and mobile (375 px): `diagrams/wireframes.md`.

## UML diagrams
- Use case: `diagrams/usecase.mmd`
- Sequence (language switch): `diagrams/sequence.mmd`
- Component: `diagrams/component.mmd`

## Architecture and page structure
Purely static front end: `index.html` with `<section data-section="...">` blocks, one stylesheet for layout and the original CSS/SVG sky/clouds/hills, one JS dictionary for translations, and a small Web Audio script for music. No server, database or build step; hosted as static files over HTTPS.

## Navigation
Fixed top navigation with anchor links to each section; collapses on mobile. Each section reachable in one click; keyboard focus visible.

## Language switching
Buttons with `data-testid` `lang-kk`, `lang-ru`, `lang-en`. Elements carry `data-i18n` keys; the script replaces texts from the dictionary, updates `<html lang>` and alt texts. Default English.

## Storage
Only `localStorage` key for the selected language (and possibly music preference). No cookies, no personal data stored, nothing sent to a server.

## Design decisions and trade-offs
1. **Single-page static site vs multipage/CMS.** Chosen: single static page. + fast, free HTTPS hosting, no attack surface, easy to review. − all content in one file grows long; no editor UI for non-developers.
2. **Web Audio generated music vs an audio file.** Chosen: generated in the browser. + no copyright issue, almost zero download size. − sounds simpler than a recorded track; needs a user gesture (browser autoplay policy), so music is off by default.
3. **CSS/SVG art vs images.** Chosen: original CSS/SVG. + original work, scales to any screen, light. − less detailed than painted anime backgrounds; more CSS to maintain.

## Reused components
Section wrapper with heading, card component (education, hobbies, projects), chip list (skills), link button (contacts/projects), language button group. All texts reuse the same i18n dictionary mechanism.
