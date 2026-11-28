# Omar & Nabeeh site (عالم عمر ونبيه)

Free kids learning site: games, stories, puzzles and short sourced lessons (Arabic, with EN/DE/FR/IT/ES home, library, mechatronics). No accounts, no ads, no personal data.

Live site: https://omar-nabeeh.pages.dev/

## Where things are
- `src/content.ts`: all library lessons (safety, values, nature, mechatronics, sport, shop). Each lesson has cards, a quiz and a source. Easiest file to review.
- `src/i18n.ts`: texts and translations (drafts, not reviewed by native speakers).
- `src/App.tsx`: home, navigation, videos, footer. `src/Game.tsx`, `Stories.tsx`, `Puzzles.tsx`, `Makers.tsx`, `Parents.tsx`, `Learn.tsx`: the areas. `src/style.css`: look and colours.
- `build.sh`, `pages.py`, `extra.py`: build the app, write one HTML page per URL (titles, descriptions, pre-rendered text), About/Privacy/Report pages, 404 and sitemap.

## Build (needs Node.js, Python 3, Google Chrome)
```
npm install
bash build.sh && python3 pages.py && python3 extra.py && python3 pwa.py
```
The last step (`pwa.py`) makes the site installable and usable offline (service worker, manifest, icons in `public/`). Output is the `site/` folder (zip at `site.zip`). Deployed by Cloudflare Pages direct upload; this repo is not linked to auto-deploy.

## Notes
- Values lessons are our own stories, a first draft that still needs review by an educational specialist.
- Translations are machine-assisted drafts.

## Rights
All rights reserved. No open-source or content license has been granted.
