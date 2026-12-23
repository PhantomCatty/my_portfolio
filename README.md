# Zhenming Duan — Portfolio

Personal game development and creative technology portfolio. React 19 + Vite; deployment base: `/my_portfolio/`.

## Run

```sh
npm install
npm run dev -- --host 127.0.0.1 --port 4180
npm run lint
npm run build
npm run preview -- --host 127.0.0.1 --port 4181
```

Open `/my_portfolio/` on the selected port. `npm run deploy` publishes the build to the existing GitHub Pages deployment; no deployment was performed during this redesign.

## Content and assets

- `src/content.js`: original approved profile, all skill descriptions, and four prior project descriptions, extracted without rewriting the copy.
- `src/App.jsx`: LUMINA summary, project notes, on-demand source viewer, and gameplay selector.
- `src/Studio.jsx`: personal introduction first, creative motivation, interactive discipline map, and a staggered project gallery with category filters. The floating navigation follows that same order.
- `src/index.css`: the personal studio design, translucent orbit illustration, responsive layouts, local font, keyboard focus styles, and reduced-motion support.
- `src/Dossier.css`: shared project-detail layout, restyled by the personal studio theme.
- `public/lumina/`: standalone snapshot of the previous LUMINA project website, including its interactive systems explanation, 3D viewer, and soundtrack. This local copy avoids requiring reviewers to access the private Sites preview. Its return-to-portfolio link is relative.
- `public/media/`: lightweight LUMINA stills and three recordings used in the portfolio overview. Videos load on demand.
- `public/code-snippets/` and `public/Design_Statement_*.pdf`: existing source excerpts and design documents.
- `src/assets/*.webp`: optimized presentation copies; original PNG files remain untouched.
- `references/App.before-redesign.jsx.txt`: exact working copy of the original application before the refactor, including the user's pre-existing edits.
- `references/content-provenance.md`: sources and scope of the LUMINA addition.

Project notes support direct links such as `/my_portfolio/#project-lumina` and `/my_portfolio/#project-proj_03`. Escape closes the native modal and restores focus. Project opening updates history and React state together. All ordinary content remains selectable and the site uses standard scrolling.

The personal site has its own visual identity: a soft lilac studio, personal portrait, glasslike orbit sculpture, an explorable map of disciplines, and casually arranged project photographs. The separate LUMINA archive retains its existing identity. The main content order is introduction → motivation → capabilities → projects.

## Updating the LUMINA archive

The archive is a snapshot, not a live connection. Update `public/lumina/` when the separate project site changes. Keep its assets and relative links together. `public/lumina/content.js` retains the original pending character-system recording slot; no footage or performance findings have been invented.
