---
id: 5
date: 2026-12-06
tool: Grok Bot
model: Grok Bot (assistant; underlying model not disclosed)
stage: refactoring
---
## Prompt summary
Move all texts to a translation dictionary

## Exact prompt
(Design decision) Keep English source text in HTML and switch languages from one JS dictionary.

## Complete response
i18n.js holds en/ru/kk strings; app.js applies them via data-i18n keys and updates the page title per language.

## Output used
Used in the site.

## Problems found
Kazakh and Russian need a native-speaker review.

## Changes made
Noted for the next iteration.

## Verification sources
Repository history: https://github.com/volor-hue/tsis01-24B031863/commits/main
